# DispatchLens · 发货通知拆箱核对

离线实训工具。用一条 UN/EDIFACT DESADV D.96A 和可选合成 CSV，检查“哪个包装里的哪一行贡献了多少发货量”。核对规则、诊断、命令行双语输出与 JSON 均由 MoonBit 实现。网页版简报只展示已有结果。Node 只读文件、选择输出和退出码。软件按 MIT 许可提供，第三方部分见 [来源与许可](THIRD_PARTY.md)。

[工程验收导航](docs/ENGINEERING-REVIEW.md)：三分钟案例、固定版本真实 CI、核心 MoonBit 源码、生成产物与适用边界。已发布核心库的[独立安装与 API 复核示例](docs/MOONCAKES.md)可从空目录执行。

## 打开离线实训页 · 0.6.3

1. 下载当前仓库源码并完整解压，或克隆后切换到待验提交。进入同时含本 README 与 `DispatchLens.html` 的目录。双击 HTML，按[三分钟验收示例](docs/ACCEPTANCE-WALKTHROUGH.md)操作。浏览器版完全离线。
2. 要检查已提供的产物，执行 `sh verify.sh --release-only`（Node.js 24，无需安装项目依赖）；要从 MoonBit 源码重建，见下方“构建与验收”。[CI 配置](.github/workflows/acceptance.yml)分别检查、构建和测试，执行错配/相符两种样例；是否绿灯请以待验提交在 GitHub Actions 中的真实结果为准。
3. [Mooncakes 核心库 `gehongyig-ai/dispatchlens@0.6.3`](https://mooncakes.io/docs/gehongyig-ai/dispatchlens@0.6.3) 已于 2026-12-30 正式发布。安装：`moon add gehongyig-ai/dispatchlens@0.6.3`。已验证独立消费者可安装运行，2026-12-31 [官方注册表记录](https://mooncakes.io/api/v0/manifest/gehongyig-ai/dispatchlens) 显示 0.6.3 构建成功，且 [公开源码包](https://download.mooncakes.io/user/gehongyig-ai/dispatchlens/0.6.3.zip) 可下载并通过 ZIP 完整性校验。核心库不包含完整网页 UI；网页和 CLI 仍不依赖账号或注册表服务。详见[已发布版本的独立消费者示例与维护发布步骤](docs/MOONCAKES.md)。

用浏览器打开解压后的 HTML，不要在 GitHub 源码预览或 ZIP 预览器里运行。单文件已内嵌 MoonBit 编译产物、四个合成练习、样式和第三方声明，无需服务器、Node、账号或联网。0.6.3 默认石墨深色，工具栏“浅色／深色”按钮可随时切换；切换不重置结果、证据或语言，不在浏览器持久化。

1. 选择 A 两箱混装、B 多层托盘、C 清册复核或 D 包装复核。先切换 EDI 和 CSV 看原文，作出判断后点“开始核验”。D 的根声明为 3 PX，实际报文中只有两个直接子托盘，点击 ROOT_COUNT 可定位第 6 段。
2. 案例在左侧，核对区先显示差额表与诊断，再显示包装树；右侧为深色原文证据栏。点 CPS、PAC、商品或数量，右侧对应原段亮起；点原段反查节点。汇总表中的 #段号 按钮可找出贡献数量的各个分箱，CSV 按钮定位对应清册行。结构本身有问题时不生成部分树或部分合计。窄屏会顺序排列，并在核对区与原文之间移动焦点；原文段支持 ↑、↓、Home、End 后按 Enter 跟踪，Tab 可离开原文。
3. 点“导入本地文件”，先选合成 EDI，再选可选 CSV。更换 EDI 会清空旧清册，输入改变会撤销之前的核验结果。未提供清册与提供空文件有不同含义。切换 English 可看英文说明。选择“导出 JSON”下载当前结果，下载位置由浏览器决定。
4. 页面只使用本地内存。内容安全策略禁止网络连接，外部文件按纯文本展示。报告包含商品和批次标识，导出后自行妥善保管。页面不支持扫码、实物清点、真实报关或业务系统对接。文件解析失败时仅展示错误附近的字节片段，非 UTF-8 字节显示可能出现替代符，偏移仍按原始字节计算。


### 新手练习 · 不用 Excel 建逐箱计划

在 **A 两箱混装 → 开始核验 → 逐箱计划 → 手填预期计划** 中打开空表。当前批次取自已核验的 BGM。按另一份合成计划手填 CPS、标识类型、商品号、单位和预期数量。五项均无默认值。参考[新手练习表](docs/START-HERE.md)和[实际录入画面](docs/screenshots/0.6.3-editor.png)。

选择 **应用并核对**，由 MoonBit 原逐箱模块检查。合法的计划即使与报文有差异也能应用。点 **导出计划 CSV** 保存六列文件，之后可用 **导入计划 CSV** 再核对。导出逐箱 JSON 用于保存结果和证据。两种文件用途不同。

- 重新进入时可修改本页已应用的手填计划。导入文件和预置计划都不会填到编辑器中。取消编辑保留原计划，有改动时会先提示。编辑中不打印旧结论。
- 手填最多 100 行。更大计划沿用原有文件导入。数据只在内存中，关闭页面、切换案例、换文件、移除或替换计划前请先导出。浏览器可能抑制离页提醒。
- CSV 固定为 shipment,cps,scheme,item,unit,quantity，UTF-8 无 BOM，LF 换行，保留前导零和数量原文。手填导出拒绝逗号、双引号、控制符和以 =、+、-、@ 开头的单元格。此保护也适用于批次。旧文件读取规则不变。在表格软件中打开可能丢失前导零，建议直接导回本工具。

### 打印中英双语核对简报

1. 在 **A 两箱混装** 点 **开始核验 → 逐箱计划 → 错配示例 → 核对简报**。整票两项相符，逐箱三项中有两项异常。002 的 +4 对应 #10、P2，003 的 −4 对应 #16、P4。
2. 简报同时显示中文与英文。默认只列异常和诊断。勾选 **列出全部明细** 可查看相符行和仅报文的数量。差额沿用核心结果。报文结构、整票清册与逐箱计划各自给出结论。没有计划时无法判断各箱是否相符。
3. 点 **打印 / 存为 PDF**。在浏览器选择 A4，关闭页眉和页脚，避免带出本地路径。PDF 含合成批次和商品号。换单后重新核验，修改计划后重新打开简报。已保存的文件不会自动更新。
4. 看 0.6.1 的[预览截图](docs/screenshots/0.6.1-brief.png)和[两种差异同页样例](docs/0.6.1-brief.pdf)。复现样例可导入 examples/split.edi 和 examples/discrepancy.csv，核验后在逐箱计划中导入 fixtures/split-cartons.csv。两份计划各自与报文比较，不互相对账。

符号 `#` 后为 EDI 段序号（不计 UNA），M 后为整票清册行，P 后为逐箱计划行。每项最多显示前六个 QTY 段号。横线表示没有依据或不适用。完整来源请另存对应 JSON。打印内容不含原文件名、完整输入、练习作答或姓名栏。仅供合成资料实训。

窄屏下按 Tab 可进入需要左右滚动的表格，用 ← 和 → 查看最右侧证据。Esc 关闭简报并返回入口。

### 逐箱核对

整票相符时仍有可能分错箱。打开 **A 两箱混装**，点 **开始核验 → 逐箱计划 → 错配示例**。比对商品 00041 在两个 CPS 节点的数量。点段号回看 EDI，点“计划 2”等按钮查看对应的 CSV 原行。

| 报文内 CPS | 商品 | 报文件数 | 计划件数 | 差额 | QTY 段 | 计划行 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 002 | 00041 | 11 | 7 | +4 | 10 | 2 |
| 002 | 00052 | 3 | 3 | 0 | 12 | 3 |
| 003 | 00041 | 7 | 11 | −4 | 16 | 4 |

同一箱可有多个商品。要查具体商品，点计划行号或对应的 QTY 段号。只点 CPS 会定位包装段，不会猜某一件商品。计划中有、箱内报文未见的商品会高亮对应计划行，并回看所属 CPS。

商品 00041 的整票合计都是 18 件。切到 **相符示例**，三行差额均为 0。点 **移除计划** 后，各箱恢复未核对状态。查看[实际截图](docs/screenshots/0.6.0-split.png)和[逐箱规则](docs/CARTONS.md)。

可导入自己的合成 EDI。核验后在逐箱面板中单独选择六列计划 CSV。原有五列整票清册仍可选，两种文件不可混用。CPS 只是在同一报文中预先约定的标识，不证明真实箱号、装箱动作或到货情况。

~~~sh
# 整票通过，退出 0
node bin/dispatchlens.mjs --zh examples/split.edi examples/split.csv
# 逐箱有差异，退出 1
node bin/dispatchlens-cartons.mjs --zh examples/split.edi fixtures/split-cartons.csv
# 逐箱相符，退出 0
node bin/dispatchlens-cartons.mjs --json examples/split.edi fixtures/split-cartons-match.csv
# 未提供计划，退出 2
node bin/dispatchlens-cartons.mjs --json examples/split.edi
~~~

“导出 JSON”仍然生成原整票报告。“导出逐箱 JSON”生成独立的 `dispatchlens-cartons/1`。自测底稿评分仍只涵盖原有教学项目。

### 按题号练习

第一次使用请看 [三分钟实训与分箱对照](docs/START-HERE.md)。点“按题号练习”，选“分箱汇总”，输入 000002。先从原文合计 016946 的三条数量，再看清册第 3 行。对照截图见 [练习结果](docs/screenshots/0.5.0-exercise.png)。题号生成器提供报文和整票清册。如需逐箱核对，另行提供同批次的合成计划。

题库 DL1 使用独立 MoonBit 生成器，按主题和六位 ASCII 数字生成一组教育用 EDI 与 CSV，题面不含答案字段。主题有 split 分箱汇总、units 件与千克、packing 托盘层级。题号是字符串，必须保留前导零。重新打开题号面板可下载当前练习的原始文件。换题时会清空底稿和旧报告。

~~~sh
node bin/dispatchlens-exercise.mjs --json split 000002
node bin/dispatchlens-exercise.mjs --json units 000000
node bin/dispatchlens-exercise.mjs --json packing 000007
~~~

生成器成功时标准输出为一个 dispatchlens-exercise/1 对象，含 id、topic、seed、edi、csv 和 schema，退出 0。非法题号或主题返回错误对象并退出 3，参数个数错误退出 64。保存题目时一同记录 DL1 版本。它只为本教学子集配题，不接受真实业务数据。

### 审单预判与复盘

在案例题目下展开“审单预判 · 自测底稿”（默认收起）。填写整单结论与批次，从原文中选择商品、件/千克、数字及证据；内置案例、题号练习与导入的合成文件均可点选 EDI 段及 CSV 行。预览通过 MoonEdifact 读取原始字节坐标，不在预判时执行教学规则。无法解析出段时提示手填。点“提交预判并复盘”后才对底稿进行评分，独立 MoonBit worksheet 评估结论及证据。完整差异核对要求每个实际项目均声明；单项练习结果不代表全单核对。

复盘展示可能的误区（根汇总重复、多箱漏计、混合单位、差额方向、清册漏审及证据不足），只在确定性数值/证据条件吻合时提示，不推断学生心理。可直接点击真实证据定位。修改重测清空真值，保留草稿。更换任意输入会清空旧结果与草稿；语言和主题不清空。原报文报告和底稿分别导出。

CLI：`node bin/dispatchlens-review.mjs --json fixtures/claims-c-exact.json examples/split.edi examples/discrepancy.csv`。评估通过 exit 0、需修正 exit 4、输入失败或不能评估 exit 3。实验模块源码/限制见 [worksheet 契约](docs/WORKSHEET.md)。原校验器命令、JSON 与退出码不变。

## 版本与验证范围

[首次公开提交 `d0e48d4`](https://github.com/gehongyig-ai/DispatchLens/commit/d0e48d4aca08c60481388bfecdb28f10ba3be545) 包含报名之前已完成的 0.5.0 原型。AI 协助了设计、代码实现、合成样例、测试和文档编写。

- **0.5.0 Linux 云端**完成了 4 项 MoonBit 测试、187 项 Node 测试和 7 组离线 Chromium 测试。详见[发布前的测试记录](docs/QA-0.5.0.md)。
- **0.5.0 Mac 实机**完成了文件逐项核对，187 项 Node 测试通过。Safari 已验证本地页面可打开并可切换至 C「清册复核」。Safari 的文件导入、证据拾取、底稿提交和导出等交互尚未完整验证。

- **0.6.0 私有候选版**在 Linux 云端执行了 219 项自动化测试和 8 组离线 Chromium 脚本。新增逐箱模块、独立报告、CLI、网页和样例。未在 Mac 或 Safari 验证本候选版，未推送公开仓库。详见[0.6.0 QA](docs/QA-0.6.0.md)和[原始测试记录](docs/validation-0.6.0.txt)。

- **0.6.1 私有候选版**增加双语简报。219 项自动化测试、9 组离线 Chromium 脚本通过。参见[验证范围](docs/QA-0.6.1.md)和[运行记录](docs/validation-0.6.1.txt)。未发布，未做 Mac 或实体打印实测。

- **0.6.2 私有候选版**修复共用 CPS 时逐箱高亮错行和窄屏简报无法用键盘查看证据列的问题。见[独立审计](docs/QA-0.6.2.md)与[失败及修复记录](docs/validation-0.6.2.txt)。

- **0.6.2 Mac 历史验证**据协调方提供的实测记录，165 个文件逐项核对一致，215 项 Node 测试通过。Safari 本地验证了 A 错配与相符组、D 阻塞及原生 A4 打印预览。该结果仅针对 0.6.2。
- **0.6.3** 增加独立计划编辑和 CSV 导出。发布前云端[核验范围](docs/QA-0.6.3.md)及[运行记录](docs/validation-0.6.3.txt)随包提供。2026-12-28 公开更新；Mac arm64 的 215 项 Node 测试已通过，新增计划编辑页面尚未在 Mac Safari 实测。以上为技术测试记录，不代表赛事验收。

公开状态与历史测试的文档修订单独记录。2026-12-29 收到 MoonBit 十二月赛报名初审通过通知。最终项目验收仍未完成，具体日期及奖励支付以主办方正式通知为准。

### CLI 三分钟实训

解压后进入 DispatchLens 目录。包内附从源码编译的 dist/validator.js，已有 Node.js 可直接运行，无需 npm install、账号、网络或真实单证。云端实测 Node.js 24.24.0。所有示例均为虚构资料。

~~~sh
node bin/dispatchlens.mjs --zh examples/split.edi examples/split.csv
node bin/dispatchlens.mjs --en examples/pallet.edi examples/pallet.csv
node bin/dispatchlens.mjs --json examples/split.edi
node bin/dispatchlens.mjs --zh examples/split.edi examples/discrepancy.csv
~~~

1. 收货复核。案例 A 的 001 是逻辑根。002 箱混装了 00041 和 00052，003 箱继续装了 00041。第 10、16 段分别贡献 11 和 7 件。00041 报文数量 18 件，00052 报文数量 3 件。实体合计 2 CT，根的 PAC 不再相加。
2. 多级理货。案例 B 的直接包装为 2 PX，内部共 3 CT。00081 的 1.125、2.875、0.5 KGM 精确合计 4.5 KGM，另有 6 PCE。禁止把这两项凑成一个总数。
3. 差异追踪。最后一条命令应返回 1。对照 CSV 第 2 至 4 行，00041 缺 2 件，00052 多 1 件，BP 商品 00093 完全未见。先查装箱记录和实物，不能据此自动修改通知。省略清册时只能确认内部一致性。
4. 纠错练习。复制合成 A，在副本中把 CPS+003+001 改成 CPS+003+099。查 CPS_ORPHAN 的原文位置，再恢复正确父标识。把任意 QTY+12 换成 QTY+52，观察为何停止对账。

## 0.3.x 界面升级与复用边界

0.3.3 增加鼠标移动方向高光、滚动边缘提示与全断点40px控件，禁用动态、减少透明度、高对比度及触控环境下自动降级。

0.3.2 使用纯 CSS 为导航、工具栏和分段按钮增加玻璃材质近似与按压反馈；表格和原文继续实色显示。支持减少动画、减少透明度及高对比度设置，保留 0.3.1 的核验状态、双语、零外部连接与核心。灵感来自 [Apple HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials)，并非 Apple 原生 Liquid Glass API。

0.3.0 只调整离线 HTML 的信息层次、排版、色彩与交互导航；0.2.0 MoonBit 核心、CLI、教学规则、原始 JSON 和合成输入不变。固定核心 `dist/validator.js` SHA-256 为 `7158a9181533cfd745d42cf7d27f0120fce81e056d0e3d6a86263b136be97605`。所有差额和诊断仍由核心输出，界面不重新计算。0.3.1 只增加中性石墨配色与临时切换。0.3.0 的 Paper 原版另行保留；0.3.1 内也可切换同一浅色方案。设计方法参考 [Unslop](https://github.com/heydamir/unslop)，未安装其技能或引入代码、样式或素材，见 THIRD_PARTY.md。

## 构建与验收

在解包后的验收源码目录执行。完整重建已在 Linux x86_64 验证，固定为 `moon 0.1.20261218 (6ec65ea)`、`moonc v1.0.0-rc3+59b6157b9` 和同版本 Core；Node 为 `v24.24.0`。工具链不随包分发，也不把其他版本视为能产出同样的字节。可参照 [MoonBit 官方安装说明](https://www.moonbitlang.com/download)：本次使用[官方固定版 Linux x86_64 编译器归档](https://cli.moonbitlang.com/binaries/1.0.0-rc3%2B59b6157b9/moonbit-linux-x86_64.tar.gz)（SHA-256 `578dae6dfa7abb5d2a3e7c5072457daeacfeb0ae025623a987a576d43cc10e74`）和[同版本官方 Core 归档](https://cli.moonbitlang.com/cores/core-1.0.0-rc3%2B59b6157b9.tar.gz)。Core 下载核对了官方 HTTPS 版本与字节长度，没有取得独立官方 SHA-256。项目第三方依赖已放在本地工作区；只验证了 JS 编译目标。

固定环境重编通过 5 项 MoonBit 源码测试（4 项原测试，加 1 项含 28 组合的箱级回归）与 219 项 Node 测试。5 个 JS 文件和离线 HTML 与公开实训版逐字节一致。这是技术复现记录，不是 Safari 实测或赛事最终验收。

~~~sh
moon version --all
node --version
sh build.sh
sh verify.sh
# 只用 Node.js：离线验证已随仓库提供的编译产物与单页
sh verify.sh --release-only
~~~

build.sh 运行 moon build . --frozen --target js --release --warn-list -27 ，先核验固定核心 SHA-256，再更新 dist 中的校验器产物。再编译 worksheet、preview、generator 和 cartons，由 node web/bundle.mjs 将固定校验器 ESM 与其他四个隔离模块组装到 HTML。verify.sh 重新构建，运行 MoonBit 的根包和 cartons 包源码测试，再通过 Node 的内置测试框架验证实际入口、字节位置、退出码和输入不变性。-27 抑制上游旧 derive 语法弃用提示。复核编译产物可在构建前后分别运行 shasum -a 256 dist/validator.js。同一工具链才适合比较生成代码哈希。无需运行 moon update 或 moon add。

`sh verify.sh --release-only` 不运行 MoonBit、无需 npm 安装，也不重写发布产物。它先根据仓库内的已编译模块、练习、网页源码和许可声明重新计算打包结果，逐字节比对 `DispatchLens.html`，再运行全部 Node 回归。也可单独运行 `node web/bundle.mjs --check`。这只验证现有发布文件彼此一致，不证明当前 MoonBit 源码已重新编译，不取代浏览器实测。用记录的 SDK 在干净 Git 工作区运行完整 `sh verify.sh` 后，可用 `git diff --exit-code -- dist DispatchLens.html` 检查重建产物是否变化。

可用 python3 package_release.py 重新生成按固定顺序与日期封装的离线发布包（同一 Python/压缩库版本）。

### 可选的浏览器回归测试

先运行 sh verify.sh。浏览器测试开发时需要 Playwright 和 Chromium。简报回归另需系统有 Poppler 的 pdftotext 和可显示中文的字体。已有这两项时，在项目根目录运行 node tests/browser.cjs。若 Chromium 位于自定义位置，可设置 CHROMIUM_PATH 为浏览器可执行文件的绝对路径。无环境时可在单独的开发环境预装免费测试工具，以下安装步骤需要联网，最终页面没有这些依赖。

~~~sh
npm install --prefix .test-tools --no-audit --no-fund playwright@1.62.1
.test-tools/node_modules/.bin/playwright install chromium
NODE_PATH="$PWD/.test-tools/node_modules" node tests/browser.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/ux.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/theme.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/glass.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/worksheet-ui.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/study-regression.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/exercise-ui.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/cartons-ui.cjs
NODE_PATH="$PWD/.test-tools/node_modules" BRIEF_PDFS="$PWD/_build/brief-pdf" node tests/brief-ui.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/evidence-ui.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/offline-audit.cjs
NODE_PATH="$PWD/.test-tools/node_modules" node tests/editor-ui.cjs
~~~

测试把单个 HTML 复制到无其他依赖的目录，用离线浏览器上下文经 file:// 打开。它检查实际下载文件与同一输入的 CLI 标准输出逐字节相等，还检查源段、切换状态、375 像素宽度和页面网络请求。0.3 新增 tests/ux.cjs，检查核心摘要及 CSP、1280×800 结果首屏、390×844 中英布局、键盘导航、弹窗焦点恢复以及移动端双向定位。云端验证使用 Linux、Playwright 1.62.1 和 Chromium 138.0.7204.0。0.3.1 新增 tests/theme.cjs，在1440×900、1280×800与390×844实际测试正常及异常报文、13组关键文字/控件对比度，切换主题前后下载 JSON 和证据状态相同。详见 docs/browser.log、docs/ux.log 与 docs/theme.log。若保留 0.2 原始 ZIP，可运行 python3 tests/release-compare.py /path/to/DispatchLens-0.2.0.zip，校验固定归档、受保护源码及七组 CLI 输出。对照截图位于 docs/screenshots。

0.5.0 的独立 QA、版本比较、变异试验和范围限制见 [QA-0.5.0](docs/QA-0.5.0.md)。测试日志保留在 [validation-0.5.0.txt](docs/validation-0.5.0.txt)。如已有本次记录的编译工具链，可直接运行以下命令。

~~~sh
node tests/mutations.mjs
# 仅在有原始旧版 ZIP 时运行对照
python3 tests/parity-050.py /path/to/DispatchLens-0.5.0.zip
python3 tests/parity-060.py /path/to/DispatchLens-0.6.0.zip
python3 tests/parity-061.py /path/to/DispatchLens-0.6.2.zip
python3 tests/parity-041.py /path/to/DispatchLens-0.4.1.zip
python3 tests/release-compare.py /path/to/DispatchLens-0.2.0.zip
python3 package_release.py
~~~

## DL-D96A/1 教学约定

这些约定只用于本项目。passed 仅指已请求的层通过，不证明完整 D.96A 合规、真实到货或具备报关资格。只使用合成数据。不会执行申报、联网、税率或 HS 推导。输出含商品与批次标识，请不要投放真实业务或个人资料。

- 使用 MoonEdifact 0.1.1 支持的语法 3，UNOA 或 UNOB 可打印 ASCII 子集，可含 UNA 和段间换行。基础 UNB 的五个数据元分别含 2、1、1、2、1 个分量。只支持单交换单报文，UNH 的 S009 必须精确为 DESADV:D:96A:UN。UNB 收发方标识各最多 35 字符。准备日期按 YYMMDD 核对 6 位数字，不推断世纪或验证其日历，时间检查 HHMM 四位及 00:00 至 23:59 范围。BGM+351+批次+9 后必须紧跟一条 DTM+137:YYYYMMDD:102，检查有效公历日期和闰年。
- 严格子集为 CPS 后一条 PAC，叶包装继续接一个或多个 LIN 与紧邻 QTY 对。CPS 标识唯一且最多 12 字符，父先子后，不允许孤儿和循环。单个无父逻辑根声明直接子包装数和统一类型。每个非根 CPS 是一个实体，PAC+1++CT 或 PAC+1++PX。深层包装按类型逐个统计。其他 PAC 解释、多根、非叶商品行和省略包装均超出范围。
- LIN+行号++商品:标识类型，行号为 1 至 6 位数字，按数值要求报文内唯一（1 与 01 冲突，保留原显示串），类型为 SA、BP 或 EN。商品与 BGM 批次各最多 35 字符。标识只允许大写 ASCII 字母、数字、点和连字符。前导零均保留，EN 不做条码校验。
- 仅处理 SG15 直接商品行中唯一一条 QTY+12:数量:单位。只支持正数，最多 15 位数字、3 位小数，遵守 UNA 小数标记。PCE 必须为整件，KGM 可有小数。千分位定点 Int64，先判断再加，溢出拒绝。原始逻辑数量保存在 raw_quantity。拒绝 PAC 下的 QTY、其他限定符及未实现的段或子组，包括 PIA、MEA、DGS、LOC、SGP、PCI。不会透过未知段继续搜寻 QTY。语义层首个阻塞问题即停止，不用部分结果对账。
- 清册仅接受严格 UTF-8 无 BOM 的简单 CSV，固定首行为 shipment,scheme,item,unit,quantity，至少一行，无空行、引号、空格、转义或额外列。LF 或 CRLF，数量用点。清册键须唯一且属于同一 BGM 批次。以 批次/类型:商品/单位 为键，先加总所有分箱，再与清册逐键比对。错单位分别显示 UNLISTED 和 MISSING，不进行换算。未列、完全缺失、缺发、超发分别为 UNLISTED、MISSING、SHORT、OVER。
- EDI 最大 1 MiB，20000 段，每段 4096 字节，32 个数据元，每元 16 分量。CSV 最大 256 KiB。对账诊断至多 40 条，truncated 表示省略剩余诊断。MoonEdifact 的诊断预算也为 40。文件路径限本地普通文件。

## CLI 与 JSON

默认中文，--en 输出英文，--json 只把单个 JSON 文档写到标准输出。0 为通过，1 为 failed，2 为 unsupported、unknown 或未完成，含解析器段长、段数、数据元数和分量数超限。3 为输入文件字节上限、文件读取、清册编码或运行错误，64 为参数错误。操作错误仅写 stderr。可用 node bin/dispatchlens.mjs --help 查看语法。

dispatchlens/1 输出 syntax、envelope、upstream_rules、business、reconciliation 和总状态 status。上游 rules 恒为 not_checked。只在语法与封套都明确通过、无诊断并有完整结构时才运行独立业务规则。上游能力限制仍保留原层 failed，总状态可为 unsupported。未提供清册标成 not_requested。unknown 表示歧义或信息不足。所有 failed 含义限于该层及本约定。

segments 保存成功解析所得每一段的位置，不含原文内容。totals.csv_row 给出清册行号，totals.delta 为报文减清册的精确带符号十进制字符串，相等时为 0，未列或未提供基准时省略。packages 以输入顺序给出父节点、深度和 PAC 证据，entities 排除根，lines 给出商品归属和原数量，totals.rows 列出参与汇总的所有 QTY 来源。issues 提供中英文理由及可用的 source 或 CSV 行号 row。可选值不存在时字段省略。segment 从 1 开始，不计 UNA，字节范围 [start,end) 从 0 开始，普通业务段含终止符。封套和解析错误可能仅指向字段或文件末尾。缺失商品仅有清册行号。数量使用 JSON 字符串。输出顺序遵循输入和首次遇见的键。

## 增量与边界

| 相邻项目 | 本项目的接口边界 |
|---|---|
| [MoonEdifact](https://mooncakes.io/docs/ShiChengxu/MoonEdifact@0.1.1) | 直接复用字节解析与封套检查。从解析树继续处理 CPS 拓扑、包装角色、叶行上下文及差异证据。 |
| [moonbit-tradedocs](https://github.com/zxwrrg/moonbit-tradedocs) | 侧重多单证规范化和交叉校验。本项目处理一份 DESADV 的包装层级，独立核对整票清册和逐箱计划。 |
| 通用条码工具 | 不生成、识别或验证条码。 |

公开对照范围有限，不能证明全球唯一。参见 [版本记录](CHANGELOG.md)、[开发与验收记录](docs/DEVELOPMENT.md) 和 [第三方声明](THIRD_PARTY.md)。

0.3.2 另有 tests/glass.cjs 验证真实按压比例、减少动态和透明效果、强制色彩降级与实色证据区。0.3.2 的 Linux 离线测试摘要见 docs/validation-0.3.2.txt。

0.3.3 的追光方向、不写行内样式、四种宽度触控与降级验证已通过，详见 docs/validation-0.3.3.txt。

### 单证逐箱验收回归

`node --test tests/carton-split-merge-acceptance.test.mjs` 复核同箱同商品明细拆行/合行不改变整票及逐箱结论，同时保留每条原始 QTY 字节证据与反序计划行索引。用例仅合成资料；测试实际 CLI 的已发布 MoonBit 编译产物，不等价于重新编译源码、真实货物核对或赛事验收。
