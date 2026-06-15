#!/usr/bin/env python3
"""Split generated/samples/*.tasks.json into individual generated/tasks/labN/<id>.json files."""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SAMPLES = ROOT / "generated" / "samples"
TASKS_DIR = ROOT / "generated" / "tasks"

written = 0
for sf in sorted(SAMPLES.glob("*.tasks.json")):
    data = json.loads(sf.read_text(encoding="utf-8"))
    lab = data.get("lab", sf.stem.split(".")[0])
    for task in data["tasks"]:
        out = TASKS_DIR / lab / f"{task['id']}.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(task, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"  {out.relative_to(ROOT)}")
        written += 1

print(f"\nDone — {written} files written.")
sys.exit(0 if written > 0 else 1)
