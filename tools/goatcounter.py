#!/usr/bin/env python3
"""公開サイトの全ページに GoatCounter の計測の1行を入れる（入っていれば何もしない）。

作品の HTML を上書きしたあとにも実行する（上書きで1行が消えるため）。
  python3 tools/goatcounter.py          # 入れる
  python3 tools/goatcounter.py --check  # 入っていないページを出すだけ（1件でもあれば終了コード1）
数えた結果は https://hiro-infj.goatcounter.com 。HIRO HUB の積み上がり（出口）もここを読む。
"""
import sys
from pathlib import Path

TAG = '<script data-goatcounter="https://hiro-infj.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>'
ROOT = Path(__file__).resolve().parent.parent


def pages():
    for p in sorted(ROOT.rglob('*.html')):
        if any(part in ('.git', 'node_modules', 'tools') for part in p.relative_to(ROOT).parts):
            continue
        yield p


def main():
    check = '--check' in sys.argv
    missing = []
    for p in pages():
        s = p.read_text(encoding='utf-8')
        if 'data-goatcounter=' in s:
            continue
        missing.append(p)
        if check:
            continue
        low = s.lower()
        i = low.rfind('</head>')
        if i < 0:
            i = low.rfind('</body>')
        if i < 0:
            print(f'入れる場所がない（</head> も </body> もない）: {p.relative_to(ROOT)}')
            continue
        p.write_text(s[:i] + TAG + '\n' + s[i:], encoding='utf-8')
        print(f'入れた: {p.relative_to(ROOT)}')
    if check:
        for p in missing:
            print(f'入っていない: {p.relative_to(ROOT)}')
        sys.exit(1 if missing else 0)
    if not missing:
        print('全ページに入っています')


if __name__ == '__main__':
    main()
