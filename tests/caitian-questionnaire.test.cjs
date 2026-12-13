const assert = require('node:assert/strict');
const { test } = require('node:test');
const { questions, validate, createApi } = require('../caitian-ai/caitian-questionnaire.js');
const { createSession } = require('../caitian-ai/caitian-session.js');
const complete = () => ({ q3: 'B,C', q4: 'C', q5: 'C', q6: '它从图片中学习', q7: 'C', q8: 'C', q9: 'B', q10: 'C', q11: '我不知道', ...Object.fromEntries(questions.filter(q => q.type === 'likert').map(q => [q.id, '3'])) });

test('questionnaire preserves special Q9 and does not contain scoring rules', () => {
    assert.equal(questions.find(q => q.id === 'q9').options[1], 'AI 学习时看的这类画特别多，所以画出来就像');
    assert.equal(questions.length, 45);
    assert.deepEqual(validate(complete()), {});
    assert.ok(questions.every(q => !('score' in q) && !('points' in q)));
});

test('required questions, unknown responses and exclusive none option', () => {
    for (const key of ['q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11']) assert.ok(validate({ ...complete(), [key]: '' })[key]);
    for (const q3 of ['A,B', 'B,B', 'F']) assert.ok(validate({ ...complete(), q3 }).q3);
    assert.deepEqual(validate({ ...complete(), q3: 'A' }), {});
    assert.ok(validate({ ...complete(), q11: 'x'.repeat(4001) }).q11);
});

test('submission sends answers without grade variables or admin credentials', async () => {
    const calls = [];
    const api = createApi('https://profiles.example/root/auth', async (url, options) => {
        calls.push({ url, options });
        return { ok: true, json: async () => ({ questionnaire_version: 'survey-v3-2026-12-13', data: { status: url.endsWith('/submit') ? 'ready' : 'missing' } }) };
    });
    assert.equal(await api.status('8班_55_1'), 'missing');
    assert.equal(await api.submit('8班_55_1', complete()), 'ready');
    assert.equal(calls[2].url, 'https://profiles.example/root/questionnaire/submit');
    assert.deepEqual(JSON.parse(calls[2].options.body), { user_id: '8班_55_1', answers: complete() });
    assert.deepEqual(calls[2].options.headers, { 'Content-Type': 'application/json' });
});

test('existing autonomous bot mode sends no hidden grades through SDK parameters', async () => {
    const config = { profileAuthUrl: 'https://profiles.example/auth', profileBotId: '7706348792413011968', profileTransport: 'variables' };
    const options = await createSession(config, '8班_55_1', 'zh', async () => ({ ok: true, json: async () => ({ data: {
        token: 'fresh', user_id_hash: 'safe', profile_ref: 'a'.repeat(43), bot_id: config.profileBotId
    } }) })).options({}, '学生55');
    assert.deepEqual(options.config.botInfo.parameters, { language: 'zh' });
});

 test('final survey removes Q12 and Q11 hint, requires all 36 scale items', () => {
    assert.equal(questions.some(q => q.id === 'q12'), false);
    assert.equal(questions.find(q => q.id === 'q11').hint, undefined);
    for (const q of questions.filter(q => q.type === 'likert')) {
        for (const value of ['', '0', '6', 'A']) assert.ok(validate({...complete(), [q.id]: value})[q.id]);
        for (const value of ['1', '5']) assert.deepEqual(validate({...complete(), [q.id]: value}), {});
    }
 });
 test('old server cannot silently discard scale responses', async () => {
    const calls = [];
    const api = createApi('https://profiles.example/auth', async url => {
        calls.push(url); return {ok:true,json:async()=>({data:{status:'missing'}})};
    });
    await assert.rejects(api.submit('1班_60_1',complete()), /正在更新/);
    assert.equal(calls.length, 1);
    assert.ok(calls[0].endsWith('/status'));
 });
