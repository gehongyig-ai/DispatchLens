// Static assembly only. Keep the complete compiled ESM intact, including its exports.
import {readFileSync,writeFileSync} from "node:fs";
import {createHash} from "node:crypto";
const args = process.argv.slice(2);
const check = args.length === 1 && args[0] === "--check";
if (args.length && !check) {
  console.error("Usage: node web/bundle.mjs [--check]");
  process.exit(64);
}
const read = path => readFileSync(path,"utf8").replace(/\r\n/g,"\n");
const core = read("dist/validator.js");
const binding = core.match(/export\s*\{\s*([\w$]+)\s+as\s+check\s*\}/)?.[1];
if (!binding) throw Error("Expected MoonBit check export");
const fixtures = Object.fromEntries(["split.edi","split.csv","pallet.edi","pallet.csv",
  "discrepancy.csv","root-count.edi"].map(f=>[f,read("examples/"+f)]));
function isolate(file, expected, localName) {
  const text=read("dist/"+file+".js");
  const m=text.match(/export\s*\{\s*([\w$]+)\s+as\s+(\w+)\s*\}\s*$/);
  if(!m || m[2]!==expected)throw Error("Missing MoonBit export: "+expected);
  return "const "+localName+"=(()=>{\n"+text.slice(0,m.index)+"\nreturn "+m[1]+";\n})();\n";
}
const plans=["split-cartons.csv","split-cartons-match.csv"].map(f=>read("fixtures/"+f));
const isolated="const demoPlans="+JSON.stringify(plans).replaceAll("<","\\u003C")+";\n"+
  isolate("cartons","checkCartons","validateCartons")+
  isolate("worksheet","review","assessWorksheet")+
  isolate("generator","exercise","createExercise")+
  isolate("preview","preview","previewRanges")+
  "const previewSources=bytes=>JSON.parse(previewRanges(bytes));\n";
const js = core + "\n{\nconst validate = "+binding+";\nconst examples = " +
  JSON.stringify(fixtures).replaceAll("<","\\u003C")+";\n"+isolated+read("web/view.js")+"\n"+read("web/study.js")+"\n"+read("web/exercise.js")+"\n"+read("web/cartons.js")+"\n"+read("web/brief.js")+"\n"+read("web/editor.js")+"\n}";
if (/<\/script/i.test(js)) throw Error("Unsafe inline script");
const css = read("web/styles.css")+"\n"+read("web/brief.css")+"\n"+read("web/editor.css");
const hash = text => createHash("sha256").update(text).digest("base64");
const notices = ["LICENSE","THIRD_PARTY.md","vendor/MoonEdifact/LICENSE","licenses/moonbit-core-LICENSE","licenses/moonbit-core-NOTICE"]
  .map(f=>f+"\n\n"+read(f)).join("\n\n").replaceAll("&","&amp;").replaceAll("<","&lt;");
const html = read("web/shell.html").replace("@SCRIPT_HASH@",hash(js)).replace("@STYLE_HASH@",hash(css))
  .replace("@STYLES@",()=>css).replace("@LICENSES@",()=>notices).replace("@SCRIPT@",()=>js);
if (check) {
  if (!readFileSync("DispatchLens.html").equals(Buffer.from(html, "utf8"))) {
    console.error("DispatchLens.html differs from the bundle assembled from current dist, fixtures, web sources and notices. No files changed.");
    process.exitCode = 1;
  } else {
    console.log("DispatchLens.html: byte-for-byte match with bundle assembled from current files.");
  }
} else {
  writeFileSync("DispatchLens.html",html);
}

