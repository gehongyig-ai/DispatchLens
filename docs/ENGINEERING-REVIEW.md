# 工程验收导航 / Engineering review

## 先看问题，而不是功能数量

在合成的两箱混装案例中，商品 00041 的总数是 18 件，整票清册通过；但 002 箱报文 11 件、独立计划 7 件，003 箱报文 7 件、独立计划 11 件。两个箱分别产生 +4、−4 的错配。若只检查合计，两项异常会互相抵消。DispatchLens 展示两行差异，并把每行连接到原始 QTY 段和独立计划 CSV 行。它供教学和审单练习，不证明实际装箱或到货，不替代真实报关。

## 源码与生成产物

| 职责 | 源码入口 |
| --- | --- |
| EDI 入口、数值与包装层级 | `main.mbt`、`headers.mbt`、`hierarchy.mbt`、`quantity.mbt`、`model.mbt` |
| 整票 CSV 对账与呈现 | `manifest.mbt`、`render.mbt` |
| 独立逐箱计划与差异 | `cartons/main.mbt` |
| 预判复盘与练习生成 | `worksheet/`、`generator/`、`preview/` |
| CLI、浏览器 UI 与打包 | `bin/`、`web/`、`build.sh` |
| 本地适配的 EDI 解析依赖 | `vendor/MoonEdifact/`（见 `THIRD_PARTY.md`） |
| MoonBit 源码测试（JS 后端）、跨入口与离线浏览器回归 | `validation_wbtest.mbt`、`cartons/acceptance_wbtest.mbt`、`tests/` |

核心业务规则由 MoonBit 实现，编译为 JS 后才从 Node CLI 与离线浏览器调用。网页界面是独立的 HTML、CSS 和 JavaScript，测试和构建工具也包含其他语言。版本库里的五个 `dist/*.js` 文件和 `DispatchLens.html` 是实际构建产物，不是额外手写实现；这些精确文件以 GitHub Linguist 的 generated 属性标记，仍然保留、可下载、可审查。未把任何手写界面、测试或源码改标为另一种语言。

## 评委快速复核（截至 2026-12-31）

| 你要验收的内容 | 一步进入 | 可核对证据 |
| --- | --- | --- |
| 离线实训与证据定位 | [三分钟案例：整票相符，逐箱 +4、−4](ACCEPTANCE-WALKTHROUGH.md) | 002 与 003 差异，QTY #10/#16、计划行 2/4；D 的 ROOT_COUNT 阻塞部分汇总 |
| 核心能否从源码重建 | [`c8f8187` 的真实 CI](https://github.com/gehongyig-ai/DispatchLens/actions/runs/52957464959) | 固定 SDK 类型检查、构建及 5 项 MoonBit 源码测试（4+1）、220 项 Node 测试全部通过；可重新跑 `sh verify.sh` |
| MoonBit 生态能否复用 | [从空目录安装真实发布包、调用逐箱 API](MOONCAKES.md) | 0.6.3 公开可下载且注册表构建成功，新下载 ZIP 与历史独立消费者安装缓存 34/34 文件一致；重新断言历史运行结果 |

### 课堂实训怎么布置（拟用方案，非已开展的课堂试验）

让学生先手算合成报文并填写独立箱计划和证据，再用工具核对。教师可让不同学生使用相同 DL1 主题和题号复现数据；要求指出哪条 QTY 与哪一计划行支撑差额，而不是只提交“通过/不通过”。[学员练习](START-HERE.md) 包含手填与逐箱错配、题号练习及 CSV 导出。工具仅用于教学，不代表真实发货、海关合规或教师认证。

## 复现关键路径

- 按 [三分钟验收示例](ACCEPTANCE-WALKTHROUGH.md) 先验证错配、相符与结构错误阻塞三个场景。
- 运行 `sh verify.sh --release-only` 验证本地发布产物的字节一致性和跨入口回归。
- 用 README 的固定 MoonBit SDK 运行 `sh verify.sh` 重建核心及离线页面。
- [GitHub Actions](https://github.com/gehongyig-ai/DispatchLens/actions) 的 acceptance 工作流检查源代码、构建、运行测试、示例与独立打包消费者；不是发布工作流，不含账号凭证。
- [Mooncakes 核心包](MOONCAKES.md) 仅包含核验核心、许可与示例，已发布 0.6.3；链接、校验和及独立消费者复核方法见该文档。

所有数据均为合成示例。AI 协助实现和测试；验收时由维护者说明需求、范围、设计和结果，不把生成文件大小、提交次数或测试数量等同于质量。
