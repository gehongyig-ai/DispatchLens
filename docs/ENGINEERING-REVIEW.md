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

## 复现关键路径

- 按 [三分钟验收示例](ACCEPTANCE-WALKTHROUGH.md) 先验证错配、相符与结构错误阻塞三个场景。
- 运行 `sh verify.sh --release-only` 验证本地发布产物的字节一致性和跨入口回归。
- 用 README 的固定 MoonBit SDK 运行 `sh verify.sh` 重建核心及离线页面。
- [GitHub Actions](https://github.com/gehongyig-ai/DispatchLens/actions) 的 acceptance 工作流检查源代码、构建、运行测试、示例与独立打包消费者；不是发布工作流，不含账号凭证。
- [Mooncakes 核心包](MOONCAKES.md) 仅包含核验核心、许可与示例；注册表实际发布状态应只根据公开链接和独立消费者验证报告判断。

所有数据均为合成示例。AI 协助实现和测试；验收时由维护者说明需求、范围、设计和结果，不把生成文件大小、提交次数或测试数量等同于质量。
