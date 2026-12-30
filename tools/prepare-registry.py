#!/usr/bin/env python3
"""Stage an actual importable DESADV/carton checker; never log in or publish."""
import argparse, json, re, shutil
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("owner", help="your verified Mooncakes namespace, not necessarily your GitHub ID")
parser.add_argument("dest", type=Path, help="new directory outside this source workspace")
a = parser.parse_args()
if not re.fullmatch(r"[A-Za-z][A-Za-z0-9_-]*", a.owner):
    parser.error("expected one registry namespace")
src = Path(__file__).resolve().parent.parent
dst = a.dest.resolve()
if dst == src or src in dst.parents or dst.exists():
    parser.error("destination must not exist and must be outside the workspace")
dst.mkdir(parents=True)
module = a.owner + "/dispatchlens"

def copy(source, target=None):
    origin = src / source
    assert origin.is_file() and not origin.is_symlink(), source
    path = dst / (target or source)
    path.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(origin, path)

def write(target, value):
    path = dst / target
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(value, encoding="utf-8")

for path in sorted(src.glob("*.mbt")):
    copy(path.name)
for path in sorted((src/"cartons").glob("*.mbt")):
    copy("cartons/"+path.name)
for path in sorted((src/"vendor/MoonEdifact").glob("*.mbt")):
    copy("vendor/MoonEdifact/"+path.name, "edifact/"+path.name)
for f in ["LICENSE","THIRD_PARTY.md","licenses/moonbit-core-LICENSE","licenses/moonbit-core-NOTICE"]:
    copy(f)
copy("vendor/MoonEdifact/LICENSE","edifact/LICENSE")
copy("vendor/MoonEdifact/moon.pkg","edifact/moon.pkg")
for sub, old, new in [("moon.pkg","ShiChengxu/MoonEdifact",module+"/edifact"),("cartons/moon.pkg","dispatchlens/validator",module)]:
    data = (src/sub).read_text(encoding="utf-8")
    assert data.count('"'+old+'"') == 1, sub
    write(sub, data.replace('"'+old+'"','"'+new+'"'))
write("moon.mod", f'name = "{module}"\nversion = "0.6.3"\nlicense = "MIT"\nreadme = "README.md"\nrepository = "https://github.com/gehongyig-ai/DispatchLens"\ndescription = "Offline DESADV D.96A educational shipment and carton plan validation with source evidence"\nkeywords = ["edi","desadv","validation"]\npreferred_target = "js"\nsupported_targets = "+js"\n')
copy("examples/split.edi","fixtures/split.edi")
copy("fixtures/split-cartons.csv","fixtures/split-cartons.csv")
write("example/moon.pkg", 'pkgtype(kind: "executable")\nimport { "'+module+'/cartons" @cartons, "moonbitlang/core/encoding/utf8" }\n')
edi = (src/"examples/split.edi").read_text(encoding="utf-8")
plan = (src/"fixtures/split-cartons.csv").read_text(encoding="utf-8")
write("example/main.mbt", '///|\nfn main {\n  let edi = '+json.dumps(edi,ensure_ascii=False)+'\n  let plan = '+json.dumps(plan,ensure_ascii=False)+'\n  println(@cartons.check_cartons(@utf8.encode(edi), plan, true, "zh"))\n}\n')
write("README.md", f"""# DispatchLens core

离线 DESADV D.96A 教学核对器。根包 `{module}` 的 `check(raw, manifest, supplied, mode)` 核对整票，子包 `{module}/cartons` 的 `check_cartons(raw, csv, supplied, mode)` 对比逐箱计划，返回 JSON 或中文诊断。raw 是原始 Bytes，supplied 明确区分无计划和空 CSV，mode 可用 "json" 或 "zh"。只用于学习，不代表真实货物检验或报关。JS 后端，无远程服务。

从源码包运行 `moon run ./example --target js`：两箱装载的同一商品共 18 件，但 002 多 4 件、003 少 4 件。数据见 fixtures。运行 `moon test --target js` 执行核心回归。安装已发布版本：`moon add {module}@0.6.3`；在调用方的 moon.pkg 导入 `"{module}/cartons" @cartons`。完整网页及命令行见 [GitHub 仓库](https://github.com/gehongyig-ai/DispatchLens)。

本包由仓库同一套原始 MoonBit 业务源码生成。保留 ShiChengxu/MoonEdifact 0.1.1（Apache-2.0）解析子集，作为 edifact 子包以避免 workspace-only 依赖解析差异；保留 LICENSE 与来源说明。作者原代码 MIT，第三方许可见 THIRD_PARTY.md、edifact/LICENSE 和 licenses/。""")
print(str(dst))
