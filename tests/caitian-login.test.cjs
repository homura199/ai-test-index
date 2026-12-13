const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const vm = require('node:vm');
const { createSession } = require('../caitian-ai/caitian-session.js');
const html = fs.readFileSync(require('node:path').join(__dirname, '../caitian-ai/index.html'), 'utf8');
const script = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].at(-1)[1];

function page({ denied = false, sdkFailure = false, questionnaire = null, lesson = '1' } = {}) {
    const stats = { mic: 0, stopped: 0, auth: 0, sdk: 0, shown: 0, alerts: [] };
    const elements = {};
    for (const id of ['className', 'studentId', 'lesson', 'lesson-label', 'lesson-intro', 'lesson-error', 'login-form', 'input-group', 'loader-wrapper',
        'login-box', 'coze-container', 'loading-text', 'start-button', 'class-error', 'student-error', 'login-error']) {
        const classes = new Set();
        elements[id] = { value: '', textContent: '', style: {}, disabled: false,
            classList: { add: (...names) => names.forEach(n => classes.add(n)),
                remove: (...names) => names.forEach(n => classes.delete(n)), contains: n => classes.has(n) },
            replaceChildren() { this.cleared = true; },
            addEventListener(type, handler) { this['on' + type] = handler; },
            setAttribute(name, value) { this[name] = value; },
            removeAttribute(name) { delete this[name]; },
            focus() { stats.focus = id; } };
    }
    elements.button = elements['start-button'];
    elements.className.value = '2'; elements.studentId.value = '55';
    elements.lesson.value = '1';
    const window = { location: { search: '?lesson=' + lesson },
        CAITIAN_CONFIG: { profileAuthUrl: 'https://profiles.example/auth', profileBotId: '7706348792413011968',
            legacyAuthUrl: 'https://legacy.example', lessonTwoBotId: '7718039693896138786' },
        CaitianSession: { createSession: (config, identity, language) => createSession(config, identity, language,
            async (url, request) => { stats.auth++; stats.authUrl = url; stats.authBody = JSON.parse(request.body); return { ok: true, json: async () => ({ data: {
                token: 'test-token', user_id_hash: 'safe', profile_ref: 'x'.repeat(43), bot_id: config.profileBotId
            } }) }; }) },
        CozeWebSDK: { WebChatClient: class {
            constructor(options) { stats.sdk++; stats.options = options; if (sdkFailure) throw new Error('SDK unavailable'); }
            showChatBot() { stats.shown++; }
            sendMessage() { throw new Error('Automatic sends are forbidden'); }
        } }
    };
    if (questionnaire) {
        window.CAITIAN_CONFIG.questionnaireEnabled = true;
        window.CaitianQuestionnaire = { open: async input => { stats.survey = input.userId; return questionnaire(); } };
    }
    const context = vm.createContext({ window, navigator: { mediaDevices: { getUserMedia: async () => {
        stats.mic++; if (denied) throw new Error('denied');
        return { getTracks: () => [{ stop() { stats.stopped++; } }] };
    } } }, document: { getElementById: id => elements[id], querySelector: () => elements.button,
        addEventListener() {} }, alert: message => stats.alerts.push(message),
        setTimeout: callback => { callback(); return 1; }, console, URLSearchParams,
        localStorage: { clear() { throw new Error('Must not erase other pages'); } },
        sessionStorage: { clear() { throw new Error('Must not erase other pages'); } }
    });
    vm.runInContext(script, context);
    return { context, stats, elements, window };
}

test('simulated student login opens the configured bot once without automatic messages', async () => {
    const p = page();
    await Promise.all([p.context.startChat(), p.context.startChat()]);
    assert.equal(p.stats.mic, 1); assert.equal(p.stats.stopped, 1);
    assert.equal(p.stats.auth, 1); assert.equal(p.stats.sdk, 1); assert.equal(p.stats.shown, 1);
    assert.equal(p.stats.options.config.bot_id, '7706348792413011968');
    assert.equal(p.stats.options.userInfo.nickname, '学生55');
    assert.equal(p.elements['coze-container'].style.display, 'block');
    assert.equal(p.stats.alerts.length, 0);
    let prevented = false;
    p.window.onbeforeunload({ preventDefault() { prevented = true; } });
    assert.equal(prevented, true);
});

test('microphone denial prevents authentication and permits a retry', async () => {
    const p = page({ denied: true });
    await p.context.startChat(); await p.context.startChat();
    assert.equal(p.stats.mic, 2); assert.equal(p.stats.auth, 0);
    assert.equal(p.elements.button.disabled, false);
    assert.match(p.elements['login-error'].textContent, /麦克风权限/);
    assert.equal(p.elements['loader-wrapper'].style.display, 'none');
    assert.equal(p.window.onbeforeunload({ preventDefault() { throw new Error('Not chatting'); } }), undefined);
});

test('invalid identity focuses the first error without opening a questionnaire or requesting access', async () => {
    const p = page({ questionnaire: () => true });
    p.elements.className.value = '';
    p.elements.studentId.value = '61';
    await p.context.startChat();
    assert.equal(p.stats.focus, 'className');
    assert.match(p.elements['student-error'].textContent, /1–60/);
    assert.equal(p.stats.survey, undefined);
    assert.equal(p.stats.mic, 0);
    p.elements.className.value = '1';
    await p.context.startChat();
    assert.equal(p.stats.focus, 'studentId');
    assert.equal(p.elements['class-error'].textContent, '');
});

test('a leading zero uses the same student identity and Chinese classroom parameters', async () => {
    const p = page({ questionnaire: () => true });
    p.elements.studentId.value = '01';
    await p.context.startChat();
    assert.equal(p.stats.survey, '2班_1_1');
    assert.equal(p.stats.options.config.botInfo.parameters.language, 'zh');
    assert.equal(p.elements.studentId.value, '1');
});

test('SDK initialization failure restores login and does not strand the loading screen', async () => {
    const p = page({ sdkFailure: true });
    await p.context.startChat();
    assert.equal(p.elements['login-box'].style.display, '');
    assert.equal(p.elements['loader-wrapper'].style.display, 'none');
    assert.equal(p.elements['coze-container'].style.display, 'none');
    assert.equal(p.elements['login-box'].classList.contains('card-exit'), false);
    assert.equal(p.elements.button.disabled, false);
    await p.context.startChat();
    assert.equal(p.stats.auth, 2);
});

test('questionnaire completion gates microphone and chat startup', async () => {
    const cancelled = page({ questionnaire: () => false });
    await cancelled.context.startChat();
    assert.equal(cancelled.stats.survey, '2班_55_1');
    assert.equal(cancelled.stats.mic, 0); assert.equal(cancelled.stats.auth, 0);
    const completed = page({ questionnaire: () => true });
    await completed.context.startChat();
    assert.equal(completed.stats.mic, 1); assert.equal(completed.stats.auth, 1);
});

test('lesson two opens the new bot with its own identity and no repeated questionnaire', async () => {
    const p = page({ lesson: '2', questionnaire: () => { throw new Error('Lesson two must not open lesson one questionnaire'); } });
    await p.context.startChat();
    assert.equal(p.elements.lesson.value, '2');
    assert.equal(p.stats.options.config.bot_id, '7718039693896138786');
    assert.equal(p.stats.authUrl, 'https://legacy.example/');
    assert.deepEqual(p.stats.authBody, { user_id: '2班_55_2' });
    assert.equal(p.stats.survey, undefined);
    assert.equal(p.stats.mic, 1);
    assert.equal(p.stats.shown, 1);
});

test('lesson two still requires microphone permission and invalid lessons cannot authenticate', async () => {
    const p = page({ lesson: '2', denied: true });
    await p.context.startChat();
    assert.equal(p.stats.auth, 0);
    assert.match(p.elements['login-error'].textContent, /麦克风权限/);
    p.elements.lesson.value = '3';
    await p.context.startChat();
    assert.equal(p.stats.focus, 'lesson');
    assert.equal(p.stats.mic, 1);
});

test('both lessons accept the newly added student numbers through 60', async () => {
    for (const lesson of ['1', '2']) for (const student of ['56','60']) {
        const p = page({lesson,questionnaire: () => true});
        p.elements.studentId.value = student;
        await p.context.startChat();
        assert.equal(p.stats.authBody.user_id, `2班_${student}_${lesson}`);
        assert.equal(p.stats.shown, 1);
    }
});
