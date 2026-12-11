// Public configuration only. Never place API keys, grades or questionnaires here.
window.CAITIAN_CONFIG = Object.freeze({
    questionnaireEnabled: true,
    // Existing autonomous bot: initialize its user variables on the server.
    profileTransport: 'variables',
    // Dedicated SCF: questionnaire and authentication passed the live checks.
    profileAuthUrl: 'https://1308037263-7d4qlm2zrr.ap-guangzhou.tencentscf.com/auth',
    profileBotId: '7706348792413011968',
    // Lesson two uses the existing token issuer and a separate lesson identity.
    lessonTwoBotId: '7718039693896138786',
    legacyAuthUrl: 'https://1308037263-lxn5m4tut3.ap-guangzhou.tencentscf.com',
    legacyBotId: '7703416522781720586'
});
