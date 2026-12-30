#!/usr/bin/env python3
"""Package the reviewed, offline 0.6.3 release; no network or installed dependencies."""
from pathlib import Path
import hashlib, stat, zipfile

root = Path(__file__).resolve().parent
out = root/"out"
out.mkdir(exist_ok=True)
archive=out/"DispatchLens-0.6.3.zip"
tmp=out/"DispatchLens-0.6.3.zip.tmp"
fixed=[".github/workflows/acceptance.yml","tools/ci-toolchain.sh","tools/ci-acceptance.sh","tools/prepare-registry.py",".gitignore","CHANGELOG.md","DispatchLens.html","LICENSE","README.md","THIRD_PARTY.md",
       "build.sh","verify.sh","moon.mod","moon.pkg","moon.work","package.json","package_release.py",
       "worksheet/moon.mod","worksheet/moon.pkg","worksheet/review.mbt","worksheet/integrity.mbt",
       "cartons/moon.pkg","cartons/main.mbt","cartons/acceptance_wbtest.mbt","preview/moon.pkg","preview/preview.mbt","generator/moon.mod","generator/moon.pkg"]
paths=[root/n for n in fixed]+list(root.glob("*.mbt"))+list((root/"generator").glob("*.mbt"))
for d in ("bin","dist","docs","examples","licenses","tests","vendor","web","fixtures"):
    paths.extend(p for p in (root/d).rglob("*") if p.is_file() and not p.is_symlink()
                 and not any(x.startswith(".") or x=="__pycache__" for x in p.relative_to(root).parts)
                 and p.suffix not in (".pyc",".tmp",".DS_Store"))
paths=sorted(set(paths),key=lambda p:p.relative_to(root).as_posix())
assert all(p.is_file() and not p.is_symlink() for p in paths)
assert hashlib.sha256((root/"dist/validator.js").read_bytes()).hexdigest()=="7158a9181533cfd745d42cf7d27f0120fce81e056d0e3d6a86263b136be97605"
with zipfile.ZipFile(tmp,"w") as z:
    for p in paths:
        name="DispatchLens/"+p.relative_to(root).as_posix()
        info=zipfile.ZipInfo(name,date_time=(2026,12,28,0,0,0))
        info.create_system=3
        mode=0o755 if p.name in ("build.sh","verify.sh","dispatchlens.mjs","dispatchlens-review.mjs","dispatchlens-exercise.mjs","dispatchlens-cartons.mjs") else 0o644
        info.external_attr=(stat.S_IFREG|mode)<<16
        z.writestr(info,p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
with zipfile.ZipFile(tmp) as z:
    assert len(z.infolist())==len(paths) and z.testzip() is None
    assert all(n.startswith("DispatchLens/") and ".." not in n.split("/") for n in z.namelist())
tmp.replace(archive)
digest=hashlib.sha256(archive.read_bytes()).hexdigest()
(out/"DispatchLens-0.6.3.zip.sha256").write_text(f"{digest}  {archive.name}\n",encoding="ascii")
print(f"{archive.name}: {archive.stat().st_size} bytes · {len(paths)} files · SHA-256 {digest}")
