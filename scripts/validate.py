"""Run from a clean checkout. Fail on stale data, stale tables or any failed check."""
import subprocess
import sys

from build import compile_data, encode
from master import ROOT
from report import render


def main():
    expected = compile_data()
    for name, records in expected.items():
        if (ROOT / "data" / f"{name}.json").read_bytes() != encode(records).encode():
            raise SystemExit(f"Stale data/{name}.json. Run python3 scripts/build.py.")
    if not (ROOT / "docs/COVERAGE.md").read_text().endswith(render(expected)):
        raise SystemExit("Refresh the coverage tables with python3 scripts/build.py.")
    print("Verified source checksums, generated JSON and coverage tables.", flush=True)
    subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", "tests", "-v"],
                   cwd=ROOT, check=True)
    subprocess.run(["node", "--test", "tests/catalog.test.mjs"], cwd=ROOT, check=True)


if __name__ == "__main__":
    main()
