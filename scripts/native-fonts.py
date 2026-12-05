"""ネイティブ版（ネットなし）用に、アプリで使う文字だけのフォントを作る。

使い方: python scripts/native-fonts.py <Google Fonts の TTF を置いたフォルダ>
（ZenMaruGothic-Medium/Bold/Black.ttf, MochiyPopOne-Regular.ttf, Nunito[wght].ttf）
ことばを足して新しい漢字が増えたら、もう一度実行して native/fonts をコミットする。
"""
import pathlib
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

root = pathlib.Path(__file__).resolve().parent.parent
src_dir = pathlib.Path(sys.argv[1])
out = root / "native" / "fonts"
out.mkdir(parents=True, exist_ok=True)

text = (root / "index.html").read_text(encoding="utf-8")
for p in (root / "src").rglob("*"):
    if p.suffix in {".ts", ".tsx", ".css"}:
        text += p.read_text(encoding="utf-8")
chars = set(text)
chars |= {chr(c) for c in range(0x20, 0x7F)}
chars |= {chr(c) for c in range(0x3000, 0x3100)}  # 記号・ひらがな・カタカナ
chars |= {chr(c) for c in range(0xFF01, 0xFF5F)}  # 全角英数
jp = "".join(sorted(chars))
ascii_only = "".join(chr(c) for c in range(0x20, 0x7F)) + "’“”…•"

jobs = [
    ("ZenMaruGothic-Medium.ttf", "zen-maru-500.woff2", jp),
    ("ZenMaruGothic-Bold.ttf", "zen-maru-700.woff2", jp),
    ("ZenMaruGothic-Black.ttf", "zen-maru-900.woff2", jp),
    ("MochiyPopOne-Regular.ttf", "mochiy-pop-one.woff2", jp),
    ("Nunito[wght].ttf", "nunito.woff2", ascii_only),
]
for src, dst, txt in jobs:
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    font = TTFont(src_dir / src)
    sub = subset.Subsetter(opts)
    sub.populate(text=txt)
    sub.subset(font)
    font.flavor = "woff2"
    font.save(out / dst)
    print(dst, (out / dst).stat().st_size // 1024, "KB")
