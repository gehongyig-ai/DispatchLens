# DispatchLens 0.6.2 独立审计

2026-12-28，云端 Linux 私有候选。先核对并独立解开 0.6.1 ZIP，保留原包及公开 0.5.0 原型。数据均为合成。完整失败断言、修复后的结果及既有回归输出见 [终端记录](validation-0.6.2.txt)。

## 发现与复现

| 问题 | 原版 0.6.1 | 候选 0.6.2 |
| --- | --- | --- |
| 逐箱计划第 5 行的商品未在报文出现，所在 CPS 002 还有其他商品 | 计划原文显示 M000，报文指向 CPS #7，表格高亮 P2 的 00041 | 表格精确高亮 P5 的 M000，仍指向 #7，不虚构 QTY |
| 英文简报宽度 320 CSS 像素，焦点从关闭按钮继续 Tab | 焦点直接回到复选框，表格最右的来源列无法通过键盘滚动查看 | Tab 可进入横向溢出的表格，用方向键滚动，Shift+Tab 反向进入，Esc 返回入口 |

第一项可手动复核。复制 fixtures/split-cartons-match.csv，在末尾新增独立的一行 `SYN-A01,002,SA,M000,PCE,1`。打开 A，开始核验，在逐箱计划中导入副本，点计划 5。批量测试另追加到 84 个计划独有商品，共 87 项，核对 3 页的边界行、切换语言、QTY 改选与计划证据清除。只有点具体计划行或数量段才高亮商品。单个 CPS 不能唯一指明商品。

第二项用 C 清册复核，开始核验后切换 English，打开 Review brief。旧版把工具条末项当作焦点循环终点。修复后根据是否横向溢出动态纳入表格。无溢出的桌面视图无需新增 Tab 停靠点。

## 实测范围

- 0.6.1 原版逐箱与打印脚本都通过。两项新回归在原归档上分别触发上述失败，在 0.6.2 通过。网页修正不涉及 MoonBit 计算或报文及计划格式。
- 0.6.2 的 sh verify.sh 通过 4 项 MoonBit、90 项原 CLI、125 项 Node 其他测试，共 219 项。底稿模块保留两条 max_nesting_depth 弃用警告。
- 原有 9 组和新增 2 组离线 Chromium 回归均通过。含键盘、640×400 CSS 像素及 2 倍设备像素密度、Chromium 2 倍视觉缩放、320 像素英文简报、PDF 渲染和旧 JSON 下载。未检测到外部请求。视觉缩放由 Chromium 协议模拟，没有操作系统辅助放大器。
- 控制指定合成文件的 File.arrayBuffer 完成顺序，实际经文件输入控件切换案例、清册、计划、移除计划和更换报文。5 个迟到的旧读取结果均未覆盖新状态。另查恶意标记、二进制、1 MiB EDI 和 256 KiB 两类 CSV 的准确边界及多 1 字节拒绝。边界内允许进入解析，非法数据不会因此获判相符。报文阻塞和清册、计划缺失分别核实。
- 0.6.1 归档中 159 个文件有 147 个逐字节未变。所有 MoonBit 源码、dist、bin 未变。10 组 CLI 的退出码、标准输出和错误流一致。旧版对照测试 release-compare.py 仅更新目标版本号。
- 完整浏览器实测仅限 Linux Chromium 138.0.7204.0。没有已安装的 Firefox 或 Playwright WebKit。系统有 WebKitGTK 运行库，但本机无可用显示，临时显示服务无法打开本地监听套接字，未能验证图形页面。另用已安装的 JavaScriptCore 2.54.3 执行 9 组整票与逐箱判断，输出和 Node CLI 逐字节一致。独立引擎测试移除 ESM 导出包装，以仅限 ASCII 的测试适配器提供编码 API，不涉及 DOM、打印或非 ASCII 编解码。未验证 Mac Safari、系统打印对话框或实体打印机。没有安装新软件。

## 开发者重跑

已有本地 SDK、Node、Playwright、Chromium、Poppler 及中文字体时，按 README 设置开发环境。以下命令在 0.6.2 目录运行。旧包指向另一个只读解压目录。两个旧版失败命令需分别执行。

~~~sh
sh verify.sh
node tests/evidence-ui.cjs
node tests/offline-audit.cjs
node tests/cartons-ui.cjs
node tests/brief-ui.cjs
# 以下两条预期分别在 P5 错行和窄屏证据焦点处失败
DL_HTML=/path/to/0.6.1/DispatchLens.html node tests/evidence-ui.cjs
DL_HTML=/path/to/0.6.1/DispatchLens.html node tests/offline-audit.cjs
# 仅已具备 libjavascriptcoregtk-4.1.so.0 的 Linux 环境
python3 tests/jsc-audit.py
# 需原版归档
python3 tests/parity-061.py /path/to/DispatchLens-0.6.1.zip
~~~

仅作教学核对，不证明实物装箱情况或申报合规。此版未发布、未报名，历史样例 PDF 和截图标明 0.6.1。
