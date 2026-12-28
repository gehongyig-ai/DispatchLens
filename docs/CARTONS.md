# DL-CT/1 逐箱计划核对

0.6.0 私有候选。独立可选层，只使用合成数据。输入是已通过 DL-D96A/1 语法、封套与教学业务检查的单条原始报文和一份完整分箱计划。独立核对不改变原整票清册、底稿或 dispatchlens/1。

- 固定表头 `shipment,cps,scheme,item,unit,quantity`。UTF-8 无 BOM，最多 256 KiB，LF 或 CRLF，不支持空行、引号、空格或额外列。每行一个唯一组合。前五列是键，原样保留前导零。
- shipment 必须等于 BGM 批次。cps 是本报文中双方事先约定的 CPS 节点标识，只接受非根 CT 叶箱。重复键、未知节点、根、托盘和中间节点使整份计划不可评估。CPS 标识只在这份报文内有意义，不能当成实物箱码。
- scheme 支持 SA、BP、EN，item 与原报文标识规则相同。数量须为正，最多 15 位数字及 3 位小数，计划小数点为点。PCE 为整件，KGM 按千分位精确相加，禁止单位换算或混加。单位不支持则整份拒绝，合法单位错配分列两条差异。
- 核对范围是全部箱内商品。同一键下合并每条直接 LIN 对应的 QTY+12，差额为报文减计划。两侧都有时按 MATCH、SHORT、OVER 显示。只有计划项为 MISSING，数量记 0，无虚构原文数量段。只有报文项为 UNLISTED，不猜计划量或差额。
- 独立报告 dispatchlens-cartons/1 的 status 为 passed、failed、not_requested、not_checked、unknown 或 unsupported。没有计划不通过。计划不合法或基础报文不可核对时，返回诊断，不展示部分核对。保留计划行号、原始 CPS/PAC、LIN/QTY 证据，段从 UNB 开始计 1，不含 UNA，字节范围含起点不含终点。
- 验收样例用 examples/split.edi。整票 00041 为 18、00052 为 3，计划 7、3、11 时三项差额为 +4、0、-4，数量段 10、12、16，计划第 2、3、4 行。计划 11、3、7 时三项均相符。另用 0903 对照 10/8 与 8/10，差额为 -2 和 +2。

## 输入样例

~~~csv
shipment,cps,scheme,item,unit,quantity
SYN-A01,002,SA,00041,PCE,7
SYN-A01,002,SA,00052,PCE,3
SYN-A01,003,SA,00041,PCE,11
~~~

计划按整份报文覆盖所有叶箱。没有该行计划时返回 UNLISTED，不能用空计划表达“全部相符”。计划引用不存在的 CPS 节点时整份无法判定。若报文自身有叶托盘承载商品，整个逐箱范围不支持，避免忽略一部分发货量。两种合法单位不同则分别报告缺项与未列，整体不通过。逐箱计划与整票清册分别同报文比较，不推定两份计划彼此一致。

## 调用和报告

独立编译的 `dist/cartons.js` 导出 `checkCartons(bytes, csv, supplied, mode)`，输入为 Uint8Array、计划字符串、是否提供、输出模式 json/zh/en。没有计划时用空串并传 false。传 true 和空串表示错误计划。该模块内部用原校验器重读报文，保留原字节范围，未引入第二套 EDI 语法解析。

`node bin/dispatchlens-cartons.mjs [--json|--zh|--en] INPUT.edi [PLAN.csv]` 默认中文。退出 0 表示逐箱相符，1 表示有差异，2 表示未请求、未检查、无法判定或不支持，3 表示文件大小、编码或读取错误，64 表示参数错误。文件输入限普通文件，EDI 不超过 1 MiB，计划不超过 256 KiB。

JSON 根字段为 schema、profile、shipment、status、rows 及可选 issue。每项保留 cps、key、actual、expected、delta、outcome、plan_row、cps_source、pac_source 和 lines。数量以十进制字符串表示。缺失可选字段直接省略。报文已有项按首次出现顺序，计划独有项按计划顺序追加。每条 lines 记录保留原始行号、原始数量、LIN 和 QTY 的段号及字节范围。issue 保存 code、zh、en 和可用的 source、plan_row、first_row。计划行号含第 1 行表头。网页每页最多展示 40 个键，导出保留所有键。

如整票清册报错，逐箱结果仍可独立判断通过业务检查的报文。不能据逐箱通过推断整票清册通过，反向亦然。主页面整票导出、底稿和题号生成器均不写入逐箱结论。
