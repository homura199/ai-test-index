"""Compile hand-authored items; randomize option positions reproducibly."""
import json, random, collections
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
NAMES = ['计算机组成与基础', '数据表示与多媒体', '操作系统与信息安全', '网络体系与通信', '网络应用与故障排查', 'C语言基础与表达式', 'C语言流程与函数', '数据结构与算法', '数据库与SQL', '人工智能与教育应用']
questions = []
for n, name in enumerate(NAMES, 1):
    rows = (Path(__file__).parent / f'bank{n:02}.txt').read_text(encoding='utf-8').splitlines()
    rows = [r for r in rows if r.strip() and not r.startswith('#')]
    assert len(rows) == 50, (name, len(rows))
    for i, row in enumerate(rows, 1):
        fields = row.split('|')
        assert len(fields) == 7, (n, i, fields)
        tag, stem, correct, a, b, c, explanation = fields
        assert len(set([correct, a, b, c])) == 4, (n, i)
        choices = [correct, a, b, c]
        random.Random(n * 1000 + i).shuffle(choices)
        questions.append(dict(id=f'Q{n:02}{i:03}', module=name, difficulty='基础' if i <= 25 else '中等' if i <= 40 else '细节', tag=tag, stem=stem.replace('\\n', '\n'), options=choices, answer=choices.index(correct), explanation=explanation, source='原创练习；按625考纲知识领域及所附模拟卷主题编写'))
assert len({q['stem'] for q in questions}) == 500, 'Duplicate stems'
assert collections.Counter(q['difficulty'] for q in questions) == {'基础':250,'中等':150,'细节':100}
out = ROOT / 'scnu625'
out.mkdir(exist_ok=True)
(out / 'questions.js').write_text('window.QUESTION_BANK = ' + json.dumps(questions, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
print(json.dumps({'total':len(questions),'difficulty':dict(collections.Counter(q['difficulty'] for q in questions)),'modules':dict(collections.Counter(q['module'] for q in questions))}, ensure_ascii=False))
