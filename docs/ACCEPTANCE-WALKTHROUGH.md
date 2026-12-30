# 三分钟关务单证实训：总件数对了，箱子也一定对吗？

DispatchLens 面向货运单证与关务实训，核对合成 UN/EDIFACT DESADV D.96A 教学子集。它帮助学生找出单证与计划的差异并回到原始证据，不证明实物已正确装箱或具备申报资格。

克隆待验提交或完整解开对应源码 ZIP，进入同时含 `README.md` 和 `DispatchLens.html` 的目录。

1. 打开离线 `DispatchLens.html`。选 A「两箱混装」，先读报文，再点「开始核验」。货号 00041 的报文和整票清册均为 18 件。
2. 点「逐箱计划」→「错配示例」。002 箱报文 11、预期 7，+4；003 箱报文 7、预期 11，−4。虽然整票相符，逐箱却有两项异常。点 #16 查看 QTY 原段，点击计划第 4 行查看独立计划依据。这个差异需要人工核对，不应自动修改实际单证。
3. 切「相符示例」确认差额归零。选择 B「多层托盘」时，货号 00081 的 4.5 KGM 与 6 PCE 分开计算。选择 D 包装核对时，错误的包装根计数应阻塞结论而非提供部分汇总。
4. 如需保存合成结果，导出 JSON 或打开核对简报打印为 PDF，保存对应来源。不要上传真实单证或个人信息。

可用 Node.js 复现 A 两种路径和 B：

```sh
node bin/dispatchlens.mjs --zh examples/split.edi examples/split.csv
node bin/dispatchlens-cartons.mjs --zh examples/split.edi fixtures/split-cartons.csv
node bin/dispatchlens-cartons.mjs --zh examples/split.edi fixtures/split-cartons-match.csv
node bin/dispatchlens.mjs --zh examples/pallet.edi examples/pallet.csv
```

预期退出码 0、1、0、0（第二项正确发现异常，故返回 1）。在验收源码目录运行 `sh verify.sh --release-only`，检查发布产物一致性和 219 项 Node 测试，不需 MoonBit SDK。重编另见 [固定工具链和完整验收](../README.md#构建与验收)。上述示例均为合成资料，目前未声称完成赛事最终验收。
