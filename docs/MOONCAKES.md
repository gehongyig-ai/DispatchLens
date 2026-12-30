# Mooncakes 发布与独立复核

原仓库是多模块开发工作区，含本地适配的 Apache-2.0 MoonEdifact 子集；根目录的内部名 `dispatchlens/validator` **不是账号归属证明**。不要直接发布根目录。先由维护者本人确认 Mooncakes 的命名空间（可能与 GitHub 不同）、同名版本是否已发布，确认发布意图。不把令牌放入脚本、仓库、对话或 CI。

用 Node.js 24、Python 3、moonc 1.0.0-rc3+59b6157b9，在仓库根目录按下列步骤生成只含审阅范围内源码的包。脚本不联网、不登录、不发布；业务源与工作区保持单源，只在生成目录内改包导入名，带齐许可、示例、5项原生测试及非敏感夹具。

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

复核包内文件、测试与两箱 +4/−4 输出后，只有维护者批准公开时才用官方认证流程 `moon login`，用 `moon whoami`（如当前 SDK 支持）核对命名空间，再在**生成目录**执行 `moon publish`。这两步不是 CI 内容。成功后从 Mooncakes 确认模块与版本、用干净的消费者项目试装该坐标，最后把真实的公开包链接写回 README；没有成功回执与新消费者验证不能说已发布。遇到版本已占用先核对实际内容，不覆盖和冒充其他包。

CI 使用 GitHub-hosted Linux 并校验 SDK 固定版本与两份 SHA-256。Core 校验和来自之前由官方 HTTPS 下载的核验记录，不宣称为官方独立签署。运行时只给仓库只读权限，CI 不持有 registry token。完整 HTML/CLI 与生成的注册表核心包使用相同的业务源、不同的包导入名。业务源码仍在根目录/目录 cartons；Mooncakes 包不分发完整 GUI。