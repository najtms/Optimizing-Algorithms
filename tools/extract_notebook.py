"""Phase 1 notebook extractor.

Loads each Jupyter notebook under Labs/, strips all cell outputs (critical for
Lab 10's ~17 MB of embedded image outputs), and splits the cells into a uniform
intermediate representation that downstream Phase 1/2 steps can consume:

  - intro          : leading title / setup cells
  - worked_examples: "Code from the lab document (Example N)" example + code
  - tasks          : "## Task N ..." problem prose paired with its reference
                     solution (from a <details> block or a following code cell)
                     and the student answer cell (which may be empty)
  - loose_code     : code cells not attached to a task/example
  - all_markdown   : every markdown source block (used for concept mining)

Stdlib only. Outputs one JSON per lab into generated/extraction/.
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LABS = ROOT / "Labs"
OUT = ROOT / "generated" / "extraction"

LAB_NUM_RE = re.compile(r"Lab_(\d+)_", re.IGNORECASE)
TASK_RE = re.compile(r"^#+\s*\**\s*Task\s+(\d+)", re.IGNORECASE | re.MULTILINE)
EXAMPLE_RE = re.compile(r"Example\s+(\d+)", re.IGNORECASE)
DETAILS_RE = re.compile(
    r"<details>.*?</summary>\s*```(?:python)?\s*(.*?)```\s*</details>",
    re.IGNORECASE | re.DOTALL,
)


# Embedded base64 image payloads (data URIs) bloat Lab 10's markdown to ~17 MB.
# Replace the payload with a short placeholder so the dataset stays lean while
# still recording that an image was present at that position.
DATA_URI_RE = re.compile(r"data:image/[^;]+;base64,[A-Za-z0-9+/=\s]+")


def cell_src(cell):
    src = cell.get("source", "")
    text = "".join(src) if isinstance(src, list) else src
    return DATA_URI_RE.sub("data:image/<stripped-base64>", text)


def classify_markdown(text):
    if TASK_RE.search(text):
        return "task"
    if "Code from the lab document" in text or EXAMPLE_RE.search(text):
        return "example_header"
    return "prose"


def extract_notebook(path):
    nb = json.loads(path.read_text(encoding="utf-8"))
    cells = nb.get("cells", [])

    lab_num = int(LAB_NUM_RE.search(path.name).group(1))

    record = {
        "lab": f"lab{lab_num}",
        "lab_number": lab_num,
        "source_file": path.name,
        "cell_count": len(cells),
        "intro_markdown": "",
        "worked_examples": [],
        "tasks": [],
        "loose_code": [],
        "all_markdown": [],
    }

    # Pre-pass: collect every markdown block for concept mining.
    for c in cells:
        if c.get("cell_type") == "markdown":
            record["all_markdown"].append(cell_src(c))

    # Main pass: pair task prose -> reference solution -> answer cell.
    pending_example = None       # example header awaiting its code cell
    pending_task = None          # task dict awaiting its answer code cell
    intro_captured = False

    for c in cells:
        ctype = c.get("cell_type")
        text = cell_src(c)

        if ctype == "markdown":
            kind = classify_markdown(text)

            if kind == "task":
                # Flush any task still waiting for an answer cell.
                if pending_task is not None:
                    record["tasks"].append(pending_task)
                tnum = TASK_RE.search(text).group(1)
                details = DETAILS_RE.search(text)
                pending_task = {
                    "task_number": int(tnum),
                    "problem_markdown": text,
                    "reference_solution": details.group(1).strip() if details else None,
                    "reference_solution_source": "details_block" if details else None,
                    "answer_code": None,
                }
                pending_example = None

            elif kind == "example_header":
                pending_example = {"header": text.strip(), "code": None}

            else:  # prose
                if not intro_captured and not record["worked_examples"] and pending_task is None:
                    record["intro_markdown"] += text + "\n"
                # A prose cell may itself be a standalone <details> solution that
                # belongs to the currently-open task.
                if pending_task is not None and pending_task["reference_solution"] is None:
                    d = DETAILS_RE.search(text)
                    if d:
                        pending_task["reference_solution"] = d.group(1).strip()
                        pending_task["reference_solution_source"] = "details_block"

        elif ctype == "code":
            intro_captured = True
            if pending_example is not None:
                pending_example["code"] = text
                record["worked_examples"].append(pending_example)
                pending_example = None
            elif pending_task is not None and pending_task["answer_code"] is None:
                pending_task["answer_code"] = text
                # If no <details> solution existed but the answer cell is filled,
                # treat the filled answer cell as the reference solution.
                if pending_task["reference_solution"] is None and text.strip():
                    pending_task["reference_solution"] = text
                    pending_task["reference_solution_source"] = "answer_cell"
                record["tasks"].append(pending_task)
                pending_task = None
            else:
                if text.strip():
                    record["loose_code"].append(text)

    if pending_task is not None:
        record["tasks"].append(pending_task)

    # Lightweight signal flags for the recommendations report.
    record["stats"] = {
        "n_worked_examples": len(record["worked_examples"]),
        "n_tasks": len(record["tasks"]),
        "n_tasks_with_solution": sum(
            1 for t in record["tasks"] if t["reference_solution"]
        ),
        "n_tasks_without_solution": sum(
            1 for t in record["tasks"] if not t["reference_solution"]
        ),
    }
    return record


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    summary = []
    for path in sorted(LABS.glob("*.ipynb"), key=lambda p: int(LAB_NUM_RE.search(p.name).group(1))):
        rec = extract_notebook(path)
        out_path = OUT / f"{rec['lab']}.extract.json"
        out_path.write_text(json.dumps(rec, indent=2, ensure_ascii=False), encoding="utf-8")
        summary.append((rec["lab"], rec["stats"]))
        print(f"{rec['lab']:6} {rec['source_file'][:48]:48} "
              f"examples={rec['stats']['n_worked_examples']} "
              f"tasks={rec['stats']['n_tasks']} "
              f"sol={rec['stats']['n_tasks_with_solution']} "
              f"nosol={rec['stats']['n_tasks_without_solution']}")
    return summary


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
