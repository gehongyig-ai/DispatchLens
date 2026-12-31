# Mooncakes 安装、独立消费与维护发布

## 已发布的 0.6.3：先验证实际能用

- 公开包：[`gehongyig-ai/dispatchlens@0.6.3`](https://mooncakes.io/docs/gehongyig-ai/dispatchlens@0.6.3)。[注册表记录](https://mooncakes.io/api/v0/manifest/gehongyig-ai/dispatchlens) 于 2026-12-31 核对：`version=0.6.3`、`has_package=true`、`build_status=success`、`yanked=false`。
- [公开源码 ZIP](https://download.mooncakes.io/user/gehongyig-ai/dispatchlens/0.6.3.zip) SHA-256：`f6bce73d40a0c95b4807235034bb3f4b6339dcc720b26290f78fa3a7fd220004`；重新下载为 47,708 字节，共 34 个文件，CRC 无误，34 个文件与 12 月 30 日独立消费者的实际安装缓存逐字节一致。
- 核心包供 MoonBit JS 后端使用，**不含完整 HTML/CLI**。若只需要实训，双击仓库内 `DispatchLens.html` 即可离线使用。[安装的 SDK](https://www.moonbitlang.com/download) 需匹配 README 构建说明；已验证编译版本 `moonc v1.0.0-rc3+59b6157b9`。

### 从一个干净目录复跑合成逐箱案例

在已安装该 MoonBit SDK 与 Node.js 的终端执行。`moon add` 从注册表下载公开依赖，不要求发布者凭证。以下不克隆本仓库、不使用 workspace 路径替代，且不调用 `moon login` 或 `moon publish`。生成的 `result.json` 保存于打印出的临时目录。

```sh
set -eu
WORK="$(mktemp -d)/dispatchlens-consumer"
mkdir "$WORK"
cd "$WORK"
cat > moon.mod <<'EOF'
name = "qa/consumer"
version = "0.1.0"
preferred_target = "js"
supported_targets = "+js"
EOF
moon add gehongyig-ai/dispatchlens@0.6.3
cat > moon.pkg <<'EOF'
pkgtype(kind: "executable")
import { "gehongyig-ai/dispatchlens/cartons" @cartons, "moonbitlang/core/encoding/utf8" }
EOF
cat > main.mbt <<'EOF'
///|
fn main {
  let edi = "UNA:+.? '\nUNB+UNOA:3+DEMOSELLER+DEMOBUYER+261227:1100+DL-A01'\nUNH+MSG-A+DESADV:D:96A:UN'\nBGM+351+SYN-A01+9'\nDTM+137:20261227:102'\nCPS+001'\nPAC+2++CT'\nCPS+002+001'\nPAC+1++CT'\nLIN+1++00041:SA'\nQTY+12:11:PCE'\nLIN+2++00052:SA'\nQTY+12:3:PCE'\nCPS+003+001'\nPAC+1++CT'\nLIN+3++00041:SA'\nQTY+12:7:PCE'\nUNT+16+MSG-A'\nUNZ+1+DL-A01'\n"
  let plan = "shipment,cps,scheme,item,unit,quantity\nSYN-A01,002,SA,00041,PCE,7\nSYN-A01,002,SA,00052,PCE,3\nSYN-A01,003,SA,00041,PCE,11\n"
  println(@cartons.check_cartons(@utf8.encode(edi), plan, true, "json"))
}
EOF
moon check --target js
moon run . --target js > result.json
node --input-type=module <<'EOF'
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const report = JSON.parse(readFileSync('result.json', 'utf8'));
assert.equal(report.schema, 'dispatchlens-cartons/1');
assert.equal(report.status, 'failed');
assert.deepEqual(report.rows.map(r => {
  assert.equal(r.lines.length, 1);
  const q = r.lines[0].qty;
  return [r.cps, r.delta, r.outcome, r.plan_row, q.segment, q.start, q.end];
}), [
  ['002', '+4', 'OVER', 2, 10, 191, 205],
  ['002', '0', 'MATCH', 3, 12, 223, 236],
  ['003', '-4', 'SHORT', 4, 16, 278, 291],
]);
console.log('PASS：逐箱差额 +4 / 0 / -4，来源段与计划行一致');
EOF
printf '复核报告保存在 %s/result.json\n' "$WORK"
```

这里 JSON `status=failed` 是正确发现发货通知与独立计划的错配，断言通过才是复核成功。总件数仍为 21 件（货号 00041 共 18 件），不能以合计相符判断两箱正确。本示例仅合成数据。

**证据范围：** 12 月 30 日独立消费者已安装公开 0.6.3 并运行上述 MoonBit 调用，返回三行 `+4 / 0 / -4`；12 月 31 日重新核对公开注册表、实际 ZIP 全量文件与 12 月 30 日留存安装缓存，并对留存 JSON 执行上述 Node.js 断言。12 月 31 日未重新安装 SDK 或重新执行 `moon add`；不以缓存比对冒充新安装实测。仓库 [CI 52957464959](https://github.com/gehongyig-ai/DispatchLens/actions/runs/52957464959) 中的本地打包消费者测试另有真实运行证据，它不等同联网安装。

## 仅维护者需要：从仓库复现 0.6.3 源包（不再次发布）

原仓库是多模块开发工作区，含本地适配的 Apache-2.0 MoonEdifact 子集；根目录的内部名 `dispatchlens/validator` **不是账号归属证明**。不要直接发布根目录。先由维护者本人确认 Mooncakes 的命名空间（可能与 GitHub 不同）、下一次版本是否已占用，确认发布意图。不把令牌放入脚本、仓库、对话或 CI。

当前 `prepare-registry.py` 固定生成 0.6.3，而这个版本已公开，以下仅复现、检查和打包，不再次发布已存在的版本。用 Node.js 24、Python 3、moonc 1.0.0-rc3+59b6157b9，在仓库根目录按下列步骤生成只含审阅范围内源码的包。脚本不联网、不登录、不发布；业务源与工作区保持单源，只在生成目录内改包导入名，带齐许可、示例、5项原生测试及非敏感夹具。

```sh
# NAMESPACE 填本人核实的 Mooncakes 账号/组织名，不要照抄示例作为账号。
STAGE="$(mktemp -d)/dispatchlens"
python3 tools/prepare-registry.py "$NAMESPACE" "$STAGE"
cd "$STAGE"
moon check --frozen --target js
moon build --frozen --target js --release
moon test --frozen --target js
moon run ./example --frozen --target js
moon package --frozen --list
```

将来有新版本时，应先调整源码及打包脚本的版本并通过独立复核；复核包内文件、测试与两箱 +4/−4 输出后，只有维护者批准公开时才用官方认证流程 `moon login`，用 `moon whoami`（如当前 SDK 支持）核对命名空间，再在**生成目录**执行 `moon publish`。这两步不是 CI 内容。下一次发布成功后从 Mooncakes 确认模块与版本、用干净的消费者项目试装该坐标，最后把真实的公开包链接写回 README；没有成功回执与新消费者验证不能说已发布。遇到版本已占用先核对实际内容，不覆盖和冒充其他包。

CI 使用 GitHub-hosted Linux 并校验 SDK 固定版本与两份 SHA-256。Core 校验和来自之前由官方 HTTPS 下载的核验记录，不宣称为官方独立签署。运行时只给仓库只读权限，CI 不持有 registry token。完整 HTML/CLI 与生成的注册表核心包使用相同的业务源、不同的包导入名。业务源码仍在根目录/目录 cartons；Mooncakes 包不分发完整 GUI。
