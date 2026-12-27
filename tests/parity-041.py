#!/usr/bin/env python3
"""Run from the project root with the original 0.4.1 ZIP as sole argument."""
from pathlib import Path
import hashlib, subprocess, sys, tempfile, zipfile

root = Path(__file__).resolve().parent.parent
archive = Path(sys.argv[1]).resolve()
assert hashlib.sha256(archive.read_bytes()).hexdigest() == '0e9ab356b9e3af82c25b0222ec1c01b71df53d8d87ee82e7c5425332d11f2a11'
with zipfile.ZipFile(archive) as z, tempfile.TemporaryDirectory(prefix="dl-parity-") as d:
    assert z.testzip() is None
    old = Path(d)
    frozen = []
    for entry in z.namelist():
        name = entry.removeprefix('DispatchLens/')
        assert name != entry and '..' not in Path(name).parts and not Path(name).is_absolute()
        if (name.startswith(('vendor/', 'licenses/', 'examples/', 'fixtures/', 'bin/'))
                or ('/' not in name and name.endswith('.mbt'))
                or name in ('dist/validator.js', 'LICENSE', 'moon.work', 'moon.pkg', 'package.json')
                or (name.startswith('tests/') and name != 'tests/release-compare.py')):
            assert (root/name).read_bytes() == z.read(entry), name
            frozen.append(name)
        if name in ('bin/dispatchlens.mjs', 'bin/dispatchlens-review.mjs',
                    'dist/validator.js', 'dist/worksheet.js', 'package.json'):
            (old/name).parent.mkdir(exist_ok=True)
            (old/name).write_bytes(z.read(entry))
    print('PASS',len(frozen),'unchanged public CLI, validator, source, original fixtures, licenses and baseline tests vs 0.4.1')
    def check(argv):
        def result(at):
            proc = subprocess.run(['node',at/argv[0],*argv[1:]],capture_output=True,timeout=10,cwd=root)
            return proc.returncode,proc.stdout,proc.stderr
        a,b=result(old),result(root)
        assert a==b and b[1] and b[0] in (0,1,2,4), (argv,a[0],b[0])
    for args in [('split.edi','split.csv'), ('pallet.edi','pallet.csv'), ('split.edi','discrepancy.csv'),
                 ('root-count.edi','pallet.csv'),('split.edi',)]:
        for flag in ['--json','--zh','--en']:
            check(['bin/dispatchlens.mjs',flag,*['examples/'+f for f in args]])
    for name, case, csv in [('a-novice','split','split'),('b-mixed','pallet','pallet'),
                            ('c-missed','split','discrepancy'),('c-exact','split','discrepancy'),
                            ('c-wrong-evidence','split','discrepancy'),('d-blocker','root-count','pallet')]:
        check(['bin/dispatchlens-review.mjs','--json','fixtures/claims-'+name+'.json',
               'examples/'+case+'.edi','examples/'+csv+'.csv'])
    print('PASS 15 validator invocations (JSON/ZH/EN) and 6 worksheet invocations with identical bytes and exit codes vs 0.4.1')
