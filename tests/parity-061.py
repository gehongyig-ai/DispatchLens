from pathlib import Path
import zipfile, sys, hashlib, subprocess, tempfile
p=Path(sys.argv[1])
version={
 'b968916c28b85c049dd8437b6c874878614ce14ed0ff6ce9ba41bdf8a7cea93c':'0.6.1',
 'a46921ef5268789ca7ebcd7e7f08300e105b8399ad8afa48434f122328ef2da6':'0.6.2'
}[hashlib.sha256(p.read_bytes()).hexdigest()]
with zipfile.ZipFile(p) as z, tempfile.TemporaryDirectory() as tmp:
    assert z.testzip() is None
    z.extractall(tmp)
    old=Path(tmp)/'DispatchLens'
    files=[Path(n).relative_to('DispatchLens') for n in z.namelist()]
    changes={str(n) for n in files if (old/n).read_bytes()!=n.read_bytes()}
    allowed={'CHANGELOG.md','README.md','DispatchLens.html','moon.mod','package_release.py',
        'tests/release-compare.py','web/shell.html','web/cartons.js','web/brief.css',
        'web/brief.js','docs/START-HERE.md','docs/DEVELOPMENT.md'}
    # Verify the only permitted bundle edits against the frozen assembly script.
    assembly=(old/'web/bundle.mjs').read_text()
    for ext,sep in [('js',r'+"\n"+'),('css',r'+"\n"+')]:
        ref='read("web/brief.'+ext+'")'
        assembly=assembly.replace(ref,ref+sep+'read("web/editor.'+ext+'")')
    assert Path('web/bundle.mjs').read_text()==assembly
    allowed.update({'web/bundle.mjs','tests/parity-061.py'})
    assert changes<=allowed,changes-allowed
    print('PASS',len(files)-len(changes),'identical original files vs',version,'Changes:',sorted(changes))
    for script,args in [('dispatchlens','--json examples/split.edi examples/split.csv'),
        ('dispatchlens','--zh examples/split.edi examples/discrepancy.csv'),
        ('dispatchlens','--en examples/root-count.edi examples/pallet.csv'),
        ('dispatchlens-cartons','--json examples/split.edi fixtures/split-cartons.csv'),
        ('dispatchlens-cartons','--json examples/split.edi fixtures/split-cartons-match.csv'),
        ('dispatchlens-cartons','--json examples/split.edi'),
        ('dispatchlens-cartons','--zh fixtures/0903-swap.edi fixtures/0903-cartons.csv'),
        ('dispatchlens-cartons','--en fixtures/0903-plan.edi fixtures/0903-cartons.csv'),
        ('dispatchlens-review','--json fixtures/claims-c-exact.json examples/split.edi examples/discrepancy.csv'),
        ('dispatchlens-exercise','--json split 000002')]:
        def run(root):
            x=subprocess.run(['node','bin/'+script+'.mjs',*args.split()],cwd=root,capture_output=True,timeout=20)
            assert x.stdout and x.returncode in (0,1,2,4)
            return x.returncode,x.stdout,x.stderr
        assert run(old)==run(Path.cwd())
        print('PASS stdout, stderr and exit vs',version,script,args)
