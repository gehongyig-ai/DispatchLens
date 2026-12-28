"""Optional Linux JavaScriptCore smoke check. No DOM, browser or Safari implied."""
from ctypes import CDLL,c_void_p as P,c_char_p as S,c_ssize_t as Size
from pathlib import Path
import json,re,subprocess
lib=CDLL("libjavascriptcoregtk-4.1.so.0")
print("JavaScriptCore",'.'.join(str(getattr(lib,'jsc_get_'+n+'_version')()) for n in ('major','minor','micro')),flush=True)
def bind(fn,ret,*args):
    f=getattr(lib,fn)
    f.argtypes=args
    f.restype=ret
    return f
ctx=bind('jsc_context_new',P)()
def evaluate(src):
    result=bind('jsc_context_evaluate',P,P,S,Size)(ctx,src.encode(),-1)
    error=bind('jsc_context_get_exception',P,P)(ctx)
    if error:raise RuntimeError(bind('jsc_exception_to_string',S,P)(error).decode())
    return bind('jsc_value_to_string',S,P)(result).decode()
# Standalone JSC lacks these Web APIs. Limit this check to plain ASCII fixtures.
evaluate("""
class TextDecoder {decode(a){if(a.some(x=>x>=128))throw Error("non-ASCII");return String.fromCharCode(...a)}}
class TextEncoder {encode(s){if(/[^\\x00-\\x7f]/.test(s))throw Error("non-ASCII");return Uint8Array.from(s,c=>c.charCodeAt(0))}}
""")
for module,cli,inputs in [
 ('validator','dispatchlens', [('examples/split.edi',None),('examples/split.edi','examples/split.csv'),
 ('examples/split.edi','examples/discrepancy.csv'),('examples/root-count.edi','examples/pallet.csv')]),
 ('cartons','dispatchlens-cartons',[('examples/split.edi',None),('examples/split.edi','fixtures/split-cartons-match.csv'),
 ('examples/split.edi','fixtures/split-cartons.csv'),('fixtures/0903-swap.edi','fixtures/0903-cartons.csv'),
 ('examples/root-count.edi','fixtures/pallet-cartons.csv')])]:
    src=Path('dist/'+module+'.js').read_text()
    export=re.search(r'export\s*\{\s*([\w$]+)\s+as\s+\w+\s*\}\s*$',src)
    evaluate("var checkInJSC=(()=>{'use strict';\n"+src[:export.start()]+"\nreturn "+export[1]+";})();")
    for edi,csv in inputs:
        args=json.dumps([Path(csv).read_bytes().decode('ascii') if csv else '',bool(csv),'json'])
        value=evaluate('checkInJSC(new Uint8Array('+str(list(Path(edi).read_bytes()))+'),...'+args+')')
        expected=subprocess.run(['node','bin/'+cli+'.mjs','--json',edi]+([csv] if csv else []),capture_output=True)
        assert expected.stdout==value.encode()+b'\n',(edi,csv)
        print('PASS',module,edi,csv,json.loads(value)['status'],'identical CLI JSON')

