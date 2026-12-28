#!/usr/bin/env python3
"""Compare shipped 0.5.0 CLI, ESM, fixture and vendor bytes. No network."""
from pathlib import Path
import hashlib, zipfile, sys, subprocess, tempfile

base=Path(sys.argv[1]).resolve()
root=Path(__file__).resolve().parent.parent
assert hashlib.sha256(base.read_bytes()).hexdigest()=='f6db57abed005589fd6a13b6bb35eecc9c02627b48163c759546dae83546cf94'
with zipfile.ZipFile(base) as z,tempfile.TemporaryDirectory(prefix='dl050-') as tmp:
    assert z.testzip() is None
    other=Path(tmp)
    frozen=0
    for path in z.namelist():
        name=path.removeprefix("DispatchLens/")
        assert name!=path and not Path(name).is_absolute() and '..' not in Path(name).parts
        if (name.startswith(('examples/','bin/','dist/','fixtures/','licenses/','vendor/','worksheet/','generator/','preview/'))
            or name.endswith('.mbt') or name in ('package.json','LICENSE','moon.work','moon.pkg')
            or (name.startswith('tests/') and name!='tests/release-compare.py')):
            assert (root/name).read_bytes()==z.read(path),name
            frozen+=1
        if name.startswith(('bin/','dist/')) or name=='package.json':
            (other/name).parent.mkdir(exist_ok=True)
            (other/name).write_bytes(z.read(path))
    print('PASS',frozen,'frozen files incl. ESM, CLI, fixtures, validator and third-party code vs 0.5.0')
    calls=0
    def compare(script,*args):
        def invoke(src):
            p=subprocess.run(['node',src/'bin'/script,*args],cwd=root,capture_output=True,timeout=15)
            return p.returncode,p.stdout,p.stderr
        left,right=invoke(other),invoke(root)
        assert left==right and left[1] and left[0] in (0,1,2,4),args
        global calls
        calls+=1
    for edi,csv in [('examples/split.edi','examples/split.csv'),('examples/pallet.edi','examples/pallet.csv'),
        ('examples/split.edi','examples/discrepancy.csv'),('examples/root-count.edi','examples/pallet.csv'),
        ('fixtures/0903-plan.edi','fixtures/0903.csv'),('fixtures/0903-swap.edi','fixtures/0903.csv'),
        ('examples/split.edi','fixtures/split-cartons.csv')]:
        compare('dispatchlens.mjs','--json',edi,csv)
    compare('dispatchlens.mjs','--json','examples/split.edi')
    for flag in ['--zh','--en']:
        compare('dispatchlens.mjs',flag,'examples/split.edi','examples/split.csv')
    compare('dispatchlens-review.mjs','--json','fixtures/claims-c-exact.json','examples/split.edi','examples/discrepancy.csv')
    compare('dispatchlens-exercise.mjs','--json','split','000002')
    print('PASS',calls,'commands with byte-identical stdout, stderr and exit status vs 0.5.0')
