"""Exercise a local Mooncakes ZIP without publishing or resolving from the registry."""
import json
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    work = Path(tmp)
    lib, app = work / "lib", work / "app"
    with zipfile.ZipFile(sys.argv[1]) as archive:
        archive.extractall(lib)
    # Workspace members can override resolution. Check the packaged version too.
    assert 'version = "0.6.3"' in (lib / "moon.mod").read_text().splitlines()
    (work / "moon.work").write_text('members = ["./app", "./lib"]\n')
    app.mkdir()
    (app / "moon.mod").write_text(
        'name = "qa/consumer"\npreferred_target = "js"\nsupported_targets = "+js"\n'
        'import { "dispatchlens/dispatchlens@0.6.3" }\n'
    )
    for name in ("moon.pkg", "main.mbt"):
        shutil.copyfile(lib / "example" / name, app / name)
    main = app / "main.mbt"
    main.write_text(main.read_text().replace('"zh"', '"json"'))
    subprocess.run(["moon", "build", ".", "--frozen", "--target", "js"], cwd=app, check=True)
    report = json.loads(subprocess.check_output(
        ["moon", "run", ".", "--frozen", "--target", "js"], cwd=app))
    assert report["status"] == "failed" and len(report["rows"]) == 3, report
    edi = (lib / "fixtures/split.edi").read_bytes()
    expected = [
        ("+4", "OVER", 2, 10, 191, 205, b"QTY+12:11:PCE'"),
        ("0", "MATCH", 3, 12, 223, 236, b"QTY+12:3:PCE'"),
        ("-4", "SHORT", 4, 16, 278, 291, b"QTY+12:7:PCE'"),
    ]
    for row, want in zip(report["rows"], expected, strict=True):
        line, = row["lines"]
        q = line["qty"]
        got = (row["delta"], row["outcome"], row["plan_row"], q["segment"],
               q["start"], q["end"], edi[q["start"]:q["end"]])
        assert got == want, (got, want)
        print("PASS local ZIP consumer", got)
