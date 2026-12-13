(function (root) {
    'use strict';
    const questions = [
        { id: 'q3', number: 3, title: '你用过下面哪些 AI 画图工具？', type: 'checkbox', options: ['没用过', '豆包 / 即梦', '通义万相', 'Midjourney', '其他'] },
        { id: 'q4', number: 4, title: '你用 AI 画图的次数大概是？', options: ['没用过', '试过 1—2 次', '偶尔用', '经常用'] },
        { id: 'q5', number: 5, title: '小明让 AI 画一只“穿宇航服的猫”，这只猫在现实中从来不存在。你觉得 AI 是怎么画出这张图的？', options: ['AI 脑子里有想法，自己构思出来的', 'AI 在网上搜到最像的图，改一改就给你', 'AI 以前看过很多猫和宇航服的照片，记住了它们的样子，再拼出一个新的', '我也说不清'] },
        { id: 'q6', number: 6, title: '请用一句话说说你选第 5 题这个选项的理由。', type: 'text' },
        { id: 'q7', number: 7, title: '如果 AI 从来没有见过“戴帽子的企鹅”，它还能画出来吗？', options: ['能，它很聪明，能自己想象出来', '不能，网上没有这张图，它找不到', '能，它学过企鹅和帽子长什么样，可以把两者组合起来', '不知道'] },
        { id: 'q8', number: 8, title: '你觉得 AI 学画画，更像下面哪一种？', options: ['像人一样有天赋，练着练着就会了', '像一个超大的图片仓库，要什么就去里面拿', '像一个学生，看了很多范画，总结出规律，自己画', '不知道'] },
        { id: 'q9', number: 9, title: 'AI 画了一张画，和你以前见过的一张几乎一样。最可能的原因是？', options: ['AI 记性特别好，把看过的画都记住了', 'AI 学习时看的这类画特别多，所以画出来就像', 'AI 故意模仿那张画', '说不清'] },
        { id: 'q10', number: 10, title: 'AI 画得好看，最主要的原因是？', options: ['它有艺术天赋', '它数据库里的图多', '它看过很多画，学到了画得好的规律', '说不清'] },
        { id: 'q11', number: 11, title: '用你自己的话说说：AI 画的画，是从哪里来的？', type: 'text' }
    ];

    const scaleOptions = ['很不同意', '不同意', '一般', '同意', '很同意'];
    questions[0].section = '课前经验与知识';
    questions.push(...[
    {
        "id": "habit1",
        "number": 1,
        "title": "我非常认真地听课。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit2",
        "number": 2,
        "title": "我能完成课堂任务。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit3",
        "number": 3,
        "title": "我在参与课堂活动的同时，会在脑海中提出新的问题。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit4",
        "number": 4,
        "title": "我积极参与课堂讨论。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit5",
        "number": 5,
        "title": "当我不能理解一个概念时，我会寻找相关的资料来帮我理解。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit6",
        "number": 6,
        "title": "当我出错的时候，我会努力找到错误的原因。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit7",
        "number": 7,
        "title": "遇到不会的难题时，我会主动请教老师或同学。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit8",
        "number": 8,
        "title": "我经常用新想法来改变自己做事的方式。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit9",
        "number": 9,
        "title": "我自己会用多个来源来获取信息。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit10",
        "number": 10,
        "title": "我有时会发现一个能挑战我某些坚定信念的好论点。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit11",
        "number": 11,
        "title": "我经常重新评估自己的经历，以便从中学习。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit12",
        "number": 12,
        "title": "在作出判断前，我通常会检查信息来源的可信度。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit13",
        "number": 13,
        "title": "我通常会在采取行动前考虑决策的更广泛影响。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "habit14",
        "number": 14,
        "title": "我经常反思自己的行为，看看是否能改进。",
        "type": "likert",
        "section": "二、学习习惯与思维习惯"
    },
    {
        "id": "ai1",
        "number": 1,
        "title": "学习人工智能很有趣。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai2",
        "number": 2,
        "title": "学习人工智能让我的日常生活更有意义。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai3",
        "number": 3,
        "title": "我对发现新的人工智能技术感到好奇。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai4",
        "number": 4,
        "title": "我有信心能做好与人工智能相关的任务。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai5",
        "number": 5,
        "title": "我相信我能掌握人工智能的知识和技能。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai6",
        "number": 6,
        "title": "我相信我能在人工智能相关的评估中取得好成绩。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai7",
        "number": 7,
        "title": "我知道什么是人工智能，并能回忆其定义。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai8",
        "number": 8,
        "title": "我知道如何使用人工智能应用（如 Siri、聊天机器人）。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai9",
        "number": 9,
        "title": "我能比较不同人工智能概念之间的差异（如深度学习、机器学习）。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai10",
        "number": 10,
        "title": "我能应用人工智能应用来解决问题。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai11",
        "number": 11,
        "title": "我知道在使用AI产品时关注个人信息安全和隐私保护的重要性。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai12",
        "number": 12,
        "title": "我知道在使用AI产品时，数据可能被恶意共享或非法出售。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai13",
        "number": 13,
        "title": "我知道对于AI机器人造成的事故，开发者、公司和用户应承担法律责任。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai14",
        "number": 14,
        "title": "我知道在AI的自动化过程中必须建立明确的责任体系，以确保可问责的监督和控制。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai15",
        "number": 15,
        "title": "我知道AI技术应以造福人类、服务社会为己任，从而承担社会责任。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai16",
        "number": 16,
        "title": "我相信AI对就业市场的影响并非完全负面；它也能带来创新和新的职业机会。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai17",
        "number": 17,
        "title": "我相信人类和AI机器人共同学习与生活是合理的。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai18",
        "number": 18,
        "title": "我认为应加强AI伦理教育，以更好地理解和应对技术发展可能带来的社会变革。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai19",
        "number": 19,
        "title": "我能够在使用AI应用时采取适当措施保护自己的隐私。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai20",
        "number": 20,
        "title": "我能够在使用AI应用时识别虚假信息，不受偏见或狭隘观点的影响。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai21",
        "number": 21,
        "title": "我不会在使用AI产品时随意提供个人敏感信息（如面部生物数据或指纹信息）。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    },
    {
        "id": "ai22",
        "number": 22,
        "title": "我能够在使用AI技术时独立评估其所提供信息的可信度和准确性。",
        "type": "likert",
        "section": "三、对人工智能的看法"
    }
].map(q => ({ ...q, options: scaleOptions })));

    function validate(answers) {
        const errors = {};
        for (const question of questions) {
            const value = answers[question.id] || '';
            if (typeof value !== 'string' || value.length > 4000) errors[question.id] = '回答过长，请控制在 4000 字以内。';
            else if (!question.optional && !value.trim()) errors[question.id] = '请按你的真实想法回答这一题。';
            else if (question.type === 'checkbox' && (!/^[A-E](,[A-E])*$/.test(value) || (value.includes('A') && value !== 'A') || new Set(value.split(',')).size !== value.split(',').length)) errors[question.id] = '“没用过”不能和其他工具同时选择。';
            else if (question.options && question.type !== 'checkbox' && !(question.type === 'likert' ? /^[1-5]$/ : /^[A-D]$/).test(value)) errors[question.id] = '请选择一个选项。';
        }
        return errors;
    }

    function createApi(authUrl, fetcher = root.fetch.bind(root)) {
        const url = new URL(authUrl);
        if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || !url.pathname.endsWith('/auth')) throw new Error('Invalid classroom endpoint');
        const base = url.href.slice(0, -5);
        async function request(path, body, timeout = 30000) {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), timeout);
            try {
                const response = await fetcher(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body), signal: controller.signal, cache: 'no-store', credentials: 'omit', redirect: 'error' });
                const result = await response.json();
                if (!response.ok) { const error = new Error('Questionnaire request failed'); error.code = result.error?.code; throw error; }
                if (!['missing', 'ready', 'processing', 'needs_review'].includes(result.data?.status)) throw new Error('Invalid questionnaire response');
                if (body.require_version && result.questionnaire_version !== body.require_version) throw new Error('问卷服务正在更新，请稍后提交。');
                return result.data.status;
            } finally { clearTimeout(timer); }
        }
        return { status: userId => request('/questionnaire/status', { user_id: userId }),
            submit: async (userId, answers) => {
                // Check server support before sending new fields: older servers discard unknown answers.
                await request('/questionnaire/status', { user_id: userId, require_version: 'survey-v3-2026-12-13' });
                return request('/questionnaire/submit', { user_id: userId, answers }, 110000);
            } };
    }

    async function open({ userId, authUrl, loginBox, onDirty = () => {} }) {
        const document = root.document;
        const api = authUrl ? createApi(authUrl) : null;
        let busy = false, pending = false, ready = false;
        const previousFocus = loginBox.contains(document.activeElement) ? document.activeElement : loginBox.querySelector('button, input, select');
        const panel = document.createElement('section');
        panel.id = 'questionnaire-panel'; panel.className = 'questionnaire-panel';
        panel.setAttribute('aria-labelledby', 'questionnaire-title');
        const header = document.createElement('header');
        header.innerHTML = '<p class="questionnaire-eyebrow">第一课时 · 课前准备</p><h2 id="questionnaire-title" tabindex="-1">课前小调查</h2>';
        const identity = document.createElement('p'); identity.className = 'questionnaire-identity';
        const [className, student] = userId.split('_');
        identity.textContent = `${className} · ${student} 号`;
        header.append(identity);
        const intro = document.createElement('p'); intro.className = 'questionnaire-intro';
        intro.textContent = '按你的真实想法回答，请预留约 10–15 分钟。回答会与班级和学号关联，用于安排本次学习。';
        header.append(intro); panel.append(header);
        const status = document.createElement('p'); status.className = 'questionnaire-status';
        status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
        const progress = document.createElement('div'); progress.className = 'questionnaire-progress';
        const progressText = document.createElement('p'); progressText.setAttribute('role', 'status'); progressText.setAttribute('aria-live', 'polite');
        const progressBar = document.createElement('progress'); progressBar.setAttribute('aria-hidden', 'true');
        const required = questions.filter(question => !question.optional);
        progressBar.max = required.length; progressBar.value = 0;
        progress.append(progressText, progressBar); panel.append(progress);
        const form = document.createElement('form'); form.noValidate = true;
        const questionFields = document.createElement('div'); form.append(questionFields);
        const controls = {}, errors = {};
        let currentSection;
        for (const question of questions) {
            if (question.section && question.section !== currentSection) {
                currentSection = question.section;
                const heading = document.createElement('h3'); heading.textContent = currentSection; questionFields.append(heading);
                if (question.type === 'likert') { const note = document.createElement('p'); note.textContent = '答案无对错之分，请根据自身的真实想法和实际情况作答。'; questionFields.append(note); }
            }
            const field = document.createElement('fieldset');
            if (question.type === 'likert') field.className = 'questionnaire-scale';
            const legend = document.createElement('legend'); legend.textContent = `${question.number}. ${question.title}${question.optional ? '（选做）' : ''}`;
            field.append(legend); controls[question.id] = [];
            if (question.hint) { const hint = document.createElement('p'); hint.className = 'questionnaire-hint'; hint.textContent = question.hint; field.append(hint); }
            if (question.options) {
                question.options.forEach((option, index) => {
                    const label = document.createElement('label'); label.className = 'questionnaire-option';
                    const input = document.createElement('input'); input.type = question.type === 'checkbox' ? 'checkbox' : 'radio';
                    input.name = question.id; input.value = question.type === 'likert' ? String(index + 1) : 'ABCDE'[index]; input.setAttribute('aria-describedby', `error-${question.id}`);
                    if (question.id === 'q3') input.addEventListener('change', () => {
                        if (input.checked) controls.q3.forEach(other => { if (other !== input && (input.value === 'A' || other.value === 'A')) other.checked = false; });
                    });
                    const span = document.createElement('span'); span.textContent = question.type === 'likert' ? option : `${input.value}. ${option}`;
                    label.append(input, span); field.append(label); controls[question.id].push(input);
                });
            } else {
                const input = document.createElement('textarea'); input.name = question.id; input.rows = question.id === 'q11' ? 4 : 2;
                input.maxLength = 4000; input.setAttribute('aria-label', question.title); input.setAttribute('aria-describedby', `error-${question.id}`);
                field.append(input); controls[question.id].push(input);
            }
            const error = document.createElement('p'); error.id = `error-${question.id}`; error.className = 'questionnaire-error';
            errors[question.id] = error; field.append(error); questionFields.append(field);
        }
        const footer = document.createElement('footer'); footer.className = 'questionnaire-actions';
        const buttons = document.createElement('div'); buttons.className = 'questionnaire-buttons';
        const back = document.createElement('button'); back.type = 'button'; back.className = 'questionnaire-secondary'; back.textContent = '返回选择身份';
        const submit = document.createElement('button'); submit.type = 'submit'; submit.textContent = '提交问卷并进入课堂';
        buttons.append(back, submit); footer.append(status, buttons); form.append(footer); panel.append(form);
        document.body.append(panel); loginBox.style.display = 'none';
        panel.querySelector('h2').focus();
        const read = () => Object.fromEntries(questions.map(q => [q.id, q.options ? controls[q.id].filter(c => c.checked).map(c => c.value).join(',') : controls[q.id][0].value.trim()]));
        const updateProgress = () => {
            const invalid = validate(read());
            const completed = required.filter(question => !invalid[question.id]).length;
            const text = `已完成 ${completed} / ${required.length} 道必答题`;
            if (progressText.textContent !== text) progressText.textContent = text;
            progressBar.value = completed;
            Object.keys(errors).forEach(id => {
                if (errors[id].textContent && !invalid[id]) {
                    errors[id].textContent = '';
                    controls[id].forEach(control => control.setAttribute('aria-invalid', 'false'));
                }
            });
        };
        updateProgress();
        let resolveDone;
        const done = new Promise(resolve => { resolveDone = resolve; });
        const finish = result => {
            onDirty(false); panel.remove(); loginBox.style.display = '';
            resolveDone(result);
            if (!result) root.setTimeout(() => {
                const target = previousFocus?.isConnected && !previousFocus.disabled ? previousFocus :
                    loginBox.querySelector('select:not(:disabled), input:not(:disabled):not([type="hidden"]), button:not(:disabled)');
                if (target && typeof target.focus === 'function') target.focus();
            }, 0);
        };
        const lock = value => { busy = value; for (const list of Object.values(controls)) list.forEach(c => { c.disabled = value || pending || ready; }); back.disabled = value; submit.disabled = value || !api; };
        const applyStatus = value => {
            pending = value === 'processing' || value === 'needs_review'; ready = value === 'ready';
            questionFields.hidden = pending || ready;
            progress.hidden = pending || ready;
            intro.hidden = pending || ready;
            if (value !== 'missing') onDirty(false);
            status.textContent = ready ? '课前问卷已完成，可以进入课堂。' : value === 'processing' ? '问卷已收到，正在准备课堂，请稍后检查状态。' : value === 'needs_review' ? '问卷已收到，需要老师确认后才能进入课堂。' : '';
            submit.textContent = ready ? '进入课堂' : pending ? '检查准备状态' : '提交问卷并进入课堂';
            lock(false);
        };
        back.addEventListener('click', () => {
            if (busy) return;
            if (!pending && !ready && Object.values(read()).some(Boolean) && !root.confirm('返回会清除尚未提交的回答，确定返回吗？')) return;
            finish(false);
        });
        const onAnswer = () => { if (!pending && !ready) { onDirty(true); updateProgress(); } };
        form.addEventListener('input', onAnswer);
        form.addEventListener('change', onAnswer);
        form.addEventListener('submit', async event => {
            event.preventDefault(); if (busy || !api) return;
            if (ready) { finish(true); return; }
            const answers = read();
            if (!pending) {
                const invalid = validate(answers);
                Object.keys(errors).forEach(id => { errors[id].textContent = invalid[id] || ''; controls[id].forEach(c => c.setAttribute('aria-invalid', invalid[id] ? 'true' : 'false')); });
                if (Object.keys(invalid).length) { controls[Object.keys(invalid)[0]][0].focus(); return; }
            }
            lock(true); submit.textContent = pending ? '正在检查…' : '正在提交…';
            status.textContent = pending ? '正在检查课堂准备状态…' : '正在准备课堂，可能需要几十秒。请保持页面打开。';
            form.setAttribute('aria-busy', 'true');
            try {
                const state = pending ? await api.status(userId) : await api.submit(userId, answers);
                applyStatus(state);
                if (state === 'ready') finish(true);
            } catch (error) {
                if (error.message.includes('正在更新')) {
                    status.textContent = error.message + ' 回答仍保留在当前页面。';
                    return;
                }
                // A timeout may occur after the backend stored the survey. Check before retrying.
                try {
                    const state = await api.status(userId);
                    applyStatus(state);
                    if (state === 'ready') { finish(true); return; }
                    if (state !== 'missing') return;
                } catch (_) { /* Keep answers in this page so the student can retry. */ }
                status.textContent = '暂时无法确认提交结果，回答仍保留在当前页面，请稍后重试。';
            } finally {
                lock(false); form.setAttribute('aria-busy', 'false');
                submit.textContent = ready ? '进入课堂' : pending ? '检查准备状态' : '提交问卷并进入课堂';
            }
        });
        if (!api) { status.textContent = '课堂暂未开放提交，请联系老师。'; lock(false); }
        else {
            lock(true); questionFields.hidden = true; progress.hidden = true; intro.hidden = true;
            submit.textContent = '正在检查…'; status.textContent = '正在检查课前资料…';
            try { applyStatus(await api.status(userId)); }
            catch (_) {
                applyStatus('missing');
                status.textContent = '暂时无法检查课前资料。可以先填写，提交时会再次确认。';
            }
        }
        return done;
    }

    root.CaitianQuestionnaire = { questions, validate, createApi, open };
    if (typeof module === 'object' && module.exports) module.exports = root.CaitianQuestionnaire;
})(typeof window !== 'undefined' ? window : globalThis);
