#!/usr/bin/env python3
"""Copy src/sim-kit/slate-kit.js into every p5.js sim that carries the kit.

A sim opts in with the marker pair below (or the single line "// @SLATE-KIT" in a new
file). Each sim keeps its own copy so that a teacher can paste one file into the p5.js
editor. Run this after editing slate-kit.js:

    python3 src/sim-kit/sync-kit.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
KIT = (ROOT / "src/sim-kit/slate-kit.js").read_text().strip()
BLOCK = re.compile(r"// >>> SLATE SIM KIT.*?// <<< SLATE SIM KIT|^// @SLATE-KIT$", re.S | re.M)

changed = 0
for js in sorted((ROOT / "docs/sims").glob("*/*.js")):
    old = js.read_text()
    new = BLOCK.sub(lambda _: KIT, old, count=1)
    if new != old:
        js.write_text(new)
        changed += 1
        print("updated", js.relative_to(ROOT))
print(f"{changed} sim(s) updated")
