"""Check the private 0.6.0 baseline before running the new paper view."""
import hashlib, subprocess, sys, tempfile, zipfile
from pathlib import Path
base=Path(sys.argv[1])
assert hashlib.sha256(base.read_bytes()).hexdigest()=='9f26144cf6923ff27525b3bbfca18da81c6412452dc00acbaa859edb11fc52bc'
root=Path(__file__).resolve().parents[1]
with zipfile.ZipFile(base) as z, tempfile.TemporaryDirectory() as tmp:
    assert z.testzip() is None
    old=Path(tmp)/'DispatchLens'
    z.extractall(tmp)
    names=[p.relative_to(old) for p in old.rglob('*') if p.is_file()]
    # Only version, packaging, documentation and presentation may change.
    changed={'CHANGELOG.md','README.md','DispatchLens.html','moon.mod','package_release.py',
             'tests/release-compare.py','web/shell.html','web/bundle.mjs','web/cartons.js',
             'web/view.js','docs/START-HERE.md','docs/DEVELOPMENT.md'}
    for n in names:
        assert (root/n).is_file()
        if n.as_posix() not in changed:
            assert (root/n).read_bytes()==(old/n).read_bytes(),n
    print('PASS',len(names)-len(changed),'frozen files vs 0.6.0 including MoonBit, dist, bin and prior test suites')
    cases=[
        ('dispatchlens.mjs','--json','examples/split.edi','examples/split.csv'),
        ('dispatchlens.mjs','--zh','examples/split.edi','examples/discrepancy.csv'),
        ('dispatchlens.mjs','--en','examples/root-count.edi','examples/pallet.csv'),
        ('dispatchlens-cartons.mjs','--json','examples/split.edi','fixtures/split-cartons.csv'),
        ('dispatchlens-cartons.mjs','--json','examples/split.edi','fixtures/split-cartons-match.csv'),
        ('dispatchlens-cartons.mjs','--json','examples/split.edi'),
        ('dispatchlens-cartons.mjs','--zh','fixtures/0903-swap.edi','fixtures/0903-cartons.csv'),
        ('dispatchlens-cartons.mjs','--en','fixtures/0903-plan.edi','fixtures/0903-cartons.csv'),
        ('dispatchlens-review.mjs','--json','fixtures/claims-c-exact.json','examples/split.edi','examples/discrepancy.csv'),
        ('dispatchlens-exercise.mjs','--json','split','000002')]
    for command,*args in cases:
        def run(d):
            p=subprocess.run(['node','bin/'+command,*args],capture_output=True,cwd=d,timeout=20)
            assert p.stdout and p.returncode in (0,1,2,4),args
            return p.returncode,p.stdout,p.stderr
        assert run(old)==run(root),args
    print('PASS',len(cases),'CLI calls with identical stdout, stderr and status vs 0.6.0')
