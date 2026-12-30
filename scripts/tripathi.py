"""Audit chapter-end case citations against the bundled eighth edition (Poppler)."""

import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
# Clinical decisions outside IBMS I, documented in docs/TRIPATHI.md.
OMITTED = {"13.1", "19.1", "23.1", "39.1", "41.1", "46.1"}


def exercises():
    """Yield exercise IDs and PDF/print locations, retaining no page text."""
    offset = -17  # printed page 1 is on PDF page 18
    for volume in range(1, 11):
        path = ROOT / "sources/tripathi-8e" / f"Tripathi_8E_{volume:02}.pdf"
        text = subprocess.check_output(["pdftotext", "-layout", path, "-"], text=True)
        pages = text.rstrip("\f").split("\f")
        for page, raw in enumerate(pages, 1):
            printed = offset + page
            if not 1 <= printed < 995:  # exclude front matter, appendices and index
                continue
            body = " ".join(raw.split())
            header = re.search(r"PROBLEM DIRECTED STUDY (\d+)\s*\.\s*1\b", body)
            if not header:
                continue
            chapter = header[1]
            # Secondary cases share the first exercise's heading. OCR occasionally
            # inserts spaces around the decimal point, notably for 2.2 and 10.1.
            for number in re.findall(rf"\b{chapter}\s*\.\s*(\d+)\.? [A-Z]", body[header.start():]):
                yield f"{chapter}.{number}", (f"tripathi{volume}", page, printed)
        offset += len(pages)


def audit():
    found = list(exercises())
    index = dict(found)
    if len(index) != 62 or len(found) != len(index):
        raise ValueError(f"Unexpected textbook exercise inventory: {found}")
    cases = json.loads((ROOT / "curated/tripathi.json").read_text())
    cited = set()
    for case in cases:
        for ref in case["refs"]:
            number = ref["exercise"]
            if number in cited or index[number] != (ref["source"], ref["page"], ref["printedPage"]):
                raise ValueError(f"Duplicate or incorrect citation in {case['id']}: {ref}")
            cited.add(number)
    remaining = index.keys() - cited
    if remaining != OMITTED:
        raise ValueError(f"Review textbook exclusions: {remaining ^ OMITTED}")
    return f"{len(index)} exercises, {len(cited)} cited in {len(cases)} cases, {len(remaining)} excluded"


if __name__ == "__main__":
    print(audit())
