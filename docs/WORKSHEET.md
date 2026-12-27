# DispatchLens 0.5.0 实训预判

新功能：学生先看合成报文/清册，作出判断并提交证据，再使用原校验器生成真值并对照。评估模块读取固定 `dispatchlens/1` JSON，而不是重新解析 EDI；不得修改原 0.3.3 归档、核心、CLI 或原报告。新增结果独立叫 `dispatchlens-review/1`。任何“错因”最多是与输入特征吻合的可能误区，不是对学生心理的推断。不用于真实报关、查税或 AEO 认证，不采学号、姓名、真实企业数据。独立 CLI 先行，网页采用可选模式，不影响原核验和 JSON 行为。

## 输入
`dispatchlens-claims/1`, `scope` 为 `practice`(仅检查明确声明，不声称完整审单) 或 `reconciliation`(对全部商品包括 MATCH 项以及非 MATCH 差异进行覆盖检查，且要求 overall)。`overall` 为原 report.status，`entities` 数组为 `{type:"CT"|"PX",count:"2",segments:[8,14]}`；实体证据只使用实体 PAC 段，不能把根 PAC 当实体。`items` 数组为 `{key,advised,outcome,delta,segments,csv_row}`。数值为完整十进制字符串，允许0和符号差额，最多3位小数，定点整数比对，不接受浮点、科学计数法或省略必填字段。`segments` 为正整数序号；排序去重且无超界。`csv_row` 为正整数或 null，MISSING 不可造EDI段。`blocker` 可选 `{code,segment}`，仅在报告业务层未通过时判定；若报告不完整/截断，不推断数量或全覆盖。最多200个声明（网页操作上限20项），64KiB claims，禁止重复 key/实体类型；严格JSON重复键拒绝，未知字段不得改变行为。所有输入为合成内容。

## 输出
`dispatchlens-review/1`, `scope`, `profile`, `shipment`, `report_status`, `verdict`: `verified`(完整范围全部确证), `verified_subset`(练习已声明项正确), `needs_correction`, `not_assessable`。结果每项含 `target`, `grade`, `claimed`, `expected`, `misconception`（可空，序列化时可省略），`expected_segments`、`expected_csv_row`（存在清册行时），`zh`,`en`。错误值优先于证据遗漏；正确值但证据缺漏/错绑分别 `partial_evidence`/`wrong_evidence`；完整核验漏报非MATCH项 `missed_discrepancy`，漏评相符项 `unassessed_item`。不要把 未比较 / unknown 误判为相符。对完整模式，若没有已选审单事项、报告未提供清册或被截断，禁止 VERIFIED。无证据的猜测不得通过。状态正确与数量正确均独立。

## 错因分类（需明确证据，不能反推心理）
- ROOT_PAC_DOUBLE_COUNT：声明等于实体+根同单位PAC，根段确在选段里。
- CROSS_UNIT_ADDITION：同商品不同计量单位的数量加法恰好等于声明且混选不同单位证据；非精确条件则无归因。
- PARTIAL_CARTON_OMISSION：所选数量段是真值的真子集，所选 QTY 数量总和与错误声明一致，无枚举子集。
- DELTA_SIGN_REVERSED：actual 正确，非零 delta 恰好反向；不猜未知理由。
- MANIFEST_ONLY_MISSED：完整核验漏报 report 中 MISSING 目标，不创设原文段。
- EVIDENCE_MISMATCH：数值状态对但未包含所有真实段/CSV行或选错。

## CLI 和边界
优先使用新入口 `node bin/dispatchlens-review.mjs --json <claims.json> <edi> [csv]`，旧入口/退出码完全不变。输入文件大小、非普通文件、UTF-8 及限制沿用原逻辑。评估正确完整/子集 exit 0，需更正 exit 4，输入/不可评估 exit 3。浏览器使用相同编译核心输出，语义不变，只有显式实训模式显示结果。真实输入使用禁令及隐私提示保留，零网络/存储。任何现金资格仍由主办方核实；原型时间真实，不伪造提交，不冒称参赛。

## 0.4.1 补强
复盘模块在计算前检查受支持报告版本、状态、重复段、数量行对应、源位置一致性、重复清册行、合计与差额、包装实体计数。声明评估超过 200 个商品或单商品证据超过 200 段时，完整核验不声称通过。此检查不证明外部存档真实性；实际 UI 与 CLI 必须重新读取 EDI/CSV 生成可信原报告，不能依靠第三方 JSON 作为真实单证。

## 0.5.0 复盘边界

- 复盘只把业务层实际阻塞诊断当作参考。猜对 ROOT_COUNT 但段号不符时显示 wrong_evidence 和真实的第 6 段。清册差异不能用作业务阻塞证据。
- 上游未检查业务、诊断截断、清册格式或批次导致无法对账、声明不存在的实体类型时，返回 not_assessable，避免给出无依据的分数。未提供清册时可以做仅报文的单项练习。
- 对能得出肯定结论的报告，交叉验证层状态、包装树与深度、行归属、数量单位、实际引用位置、清册行连续性和每条差异诊断。单独提供的 JSON 不能证明原文真实性。网页和 CLI 始终根据合成 EDI/CSV 重算。
- 预览仅返回 segment、start 和 end。编号以 UNB 为 1，不计 UNA。字节范围从 0 开始，含起点、不含终点。底稿取证无需把文本行号当作段号。
