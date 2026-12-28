#!/usr/bin/env python3
"""Compare a 0.3 UI release with the saved, hash-verified 0.2 project ZIP.
No downloads; pass the original archive as the only argument.
"""
from pathlib import Path
import hashlib, subprocess, sys, tempfile, zipfile

root = Path(__file__).resolve().parent.parent
base = Path(sys.argv[1]).resolve()
assert hashlib.sha256(base.read_bytes()).hexdigest() == "4bf3f5bc8450e41a967e6e0ff859e4281791e9dc567316f0ae292bc94e4825b9"
with zipfile.ZipFile(base) as z:
    assert z.testzip() is None
    names = z.namelist()
    old = lambda n: z.read("DispatchLens/"+n)
    protected = sorted(n.removeprefix("DispatchLens/") for n in names
        if n.startswith("DispatchLens/") and (
            n.endswith(".mbt") or n.startswith(("DispatchLens/vendor/","DispatchLens/licenses/",
                "DispatchLens/examples/","DispatchLens/bin/","DispatchLens/dist/"))
            or n in ("DispatchLens/LICENSE","DispatchLens/moon.pkg","DispatchLens/moon.work",
                    "DispatchLens/package.json","DispatchLens/tests/cli.test.mjs","DispatchLens/tests/browser.cjs")
        ))
    for name in protected:
        assert (root/name).read_bytes() == old(name), "Changed protected file: "+name
    assert (root/"moon.mod").read_bytes() == old("moon.mod").replace(b'version = "0.2.0"',b'version = "0.6.3"')
    assert hashlib.sha256((root/"dist/validator.js").read_bytes()).hexdigest() == "7158a9181533cfd745d42cf7d27f0120fce81e056d0e3d6a86263b136be97605"
    with tempfile.TemporaryDirectory(prefix="dispatchlens-parity-") as directory:
        other = Path(directory)
        for name in ("dist/validator.js","bin/dispatchlens.mjs","package.json"):
            p=other/name; p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(old(name))
        fixtures = root/"examples"
        cases = [
            [fixtures/"split.edi",fixtures/"split.csv"],
            [fixtures/"pallet.edi",fixtures/"pallet.csv"],
            [fixtures/"split.edi",fixtures/"discrepancy.csv"],
            [fixtures/"root-count.edi",fixtures/"pallet.csv"],
            [fixtures/"split.edi"],
        ]
        (other/"empty.csv").write_bytes(b"")
        cases.append([fixtures/"split.edi",other/"empty.csv"])
        (other/"bad.edi").write_bytes((fixtures/"split.edi").read_bytes().replace(b"UNT+16",b"UNT+17"))
        cases.append([other/"bad.edi"])
        for case in cases:
            args=["--json",*map(str,case)]
            a=subprocess.run(["node",str(other/"bin/dispatchlens.mjs"),*args],capture_output=True)
            b=subprocess.run(["node",str(root/"bin/dispatchlens.mjs"),*args],capture_output=True)
            assert (a.returncode,a.stdout,a.stderr)==(b.returncode,b.stdout,b.stderr), "JSON parity failure: "+str(case)
            assert a.returncode in (0,1,2) and a.stdout.startswith(b"{")
        print("PASS",len(protected),"protected files byte-identical; only module version changed")
        print("PASS",len(cases),"baseline CLI cases with byte-identical JSON, stderr and exit status")
