# Dependencies and sources

DispatchLens original code is MIT licensed. AI assistance covered design, implementation, synthetic fixtures, tests and documentation. No independent human certification is implied.

- [ShiChengxu/MoonEdifact 0.1.1](https://github.com/ShiChengxu-creater/MoonEdifact), Apache-2.0. [Mooncakes archive](https://download.mooncakes.io/user/ShiChengxu/MoonEdifact/0.1.1.zip) SHA-256 763aeb186c3f8a017331224b4f816cf1dad4ef20d337c802e319e4526cc1a568. The workspace points to vendor/MoonEdifact and moon.mod pins the version. The included LICENSE, moon.mod and six .mbt files are byte-identical to the archive. The local moon.pkg marks removal of the unused json import. report.mbt, the command-line application, examples, documentation and tests were omitted. The upstream report uses obsolete .to_json() calls under the tested SDK. DispatchLens reads parse statuses directly and does not use the omitted report or is_valid helper. No upstream NOTICE file was in the archive.
- [MoonBit core](https://github.com/moonbitlang/core), Apache-2.0. See licenses/moonbit-core-LICENSE and licenses/moonbit-core-NOTICE. dist/validator.js is generated from the MoonBit sources and includes code from these dependencies. Preserve all notices when distributing it. Node built-ins supply I/O and the external test harness. No npm dependencies.
- Directory references for group context are the [UNECE D.96A DESADV table](https://service.unece.org/trade/untdid/d96a/trmd/desadv_s.htm) and [message definitions](https://service.unece.org/trade/untdid/d96a/trmd/desadv_d.htm). SG10 starts at CPS, SG11 carries PAC and its own quantities, SG15 starts with LIN and has its own quantity position 0600. Compare [D.96A implementation guide, group structure](https://docmaster.supplier.daimlertruck.com/DMPublic/en/doc/ALD00001701.2021-02-26.EN.pdf#page=3) and [QTY qualifier 12 example, p.30](https://www.cummins.com/sites/default/files/2024-04/Cummins-Meritor%20Implementation%20Manual%20DESADV%20D96A%20CM%203.2.pdf#page=30). Direct access to the UNECE pages returned HTTP 403 in the build environment. Indexed official excerpts and implementation guides were cross-checked. This is a limited educational convention, not an implementation of every segment or code list.


- Header references include [UNECE Annex B, UNB](https://unece.org/trade/uncefact/unedifact/part-4-Annex-B) and [DESADV D.96A section 4.1.1, position 0030](https://service.unece.org/trade/untdid/d96a/trmd/desadv_d.htm). This profile chooses an immediate DTM+137 with format 102, a more restrictive convention than requiring a document date. Calendar and HHMM checks are explicit local checks. Neither a complete envelope profile nor full message certification is implied.
- DispatchLens.html embeds dist/validator.js and these notices. Presentation code and original SVG are MIT. No CDN assets, third-party front-end libraries or custom fonts are loaded. Playwright and the Chromium headless shell are development-only test tools, excluded from distribution.

- 0.3.0 界面设计方法参考 [Unslop](https://github.com/heydamir/unslop)，Damir Sokolovsky (@heydamir)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。参考其[设计方法](https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md)及 [CJK 参考规范](https://github.com/heydamir/unslop/blob/main/skills/unslop/references/cjk.md)，用以减少装饰、突出任务与证据、改善中文排版。DispatchLens 自行实现界面；未安装 Unslop 技能，未复制其原代码、样式、文字或素材，不将其作为构建或运行依赖。

- 0.3.1 参考 Apple Human Interface Guidelines 的 [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) 与 [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) 方法：深浅色使用独立语义配色，优先可读性与清晰层次，避免过度透明装饰。根据用户偏好默认石墨深色，提供本页内临时切换。自行制作中性配色和原项目图标；未复制 Apple 或 ChatGPT 标志、专有图标、网页设计素材或代码，不构成关联、授权或背书。

- 0.3.2 以 [Apple Materials 指南](https://developer.apple.com/design/human-interface-guidelines/materials) 的控制层与内容层分离为灵感，自行编写纯 CSS 玻璃近似；未引入 Apple 原生 API、代码、图标或其他素材。

- 0.3.3 按独立 AI 视觉评审建议，独立实现方向高光与交互降级；无新增运行依赖。

- 0.4.0 候选新增 `worksheet` 独立 MoonBit 模块与 UI，设计参考 Gemini 用户转述的建议并自行实现，AI 协助范围如上。`dist/worksheet.js` 同样含 MoonBit core，依现有 Apache-2.0 LICENSE/NOTICE 分发。不依赖或复用其他贸易单证应用的代码。

- 0.5.0 新增的 DL1 合成练习代码和题面由本项目在 AI 协助下自行编写。预览程序再次调用已注明来源的 MoonEdifact 0.1.1 仅读取段坐标。`dist/generator.js` 和 `dist/preview.js` 同样包含 MoonBit core，沿用上述 Apache-2.0 许可和声明。未增加外部运行库。

- 0.6.0 的逐箱比较、合成计划和网页交互由本项目在 AI 协助下编写。独立编译产物 dist/cartons.js 复用冻结的校验器源码，包含上述 MoonEdifact 0.1.1 子集和 MoonBit core。分发时保留上述许可与声明，无新增网络服务或运行库。
