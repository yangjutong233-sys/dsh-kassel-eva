# DSH KASSEL × EVA

**卡塞尔执行终端主题 × EVA 桌宠** —— 基于 [DeepSeek Harness（DSH）](https://github.com/deepseek-ai) 的持久化主题扩展包。

把 DSH Web 界面美化成「卡塞尔学院档案终端 × EVA 生体监测台」：冷冽深海军蓝执行终端主题，配右下角随真实运行状态驱动（待机/思考/工作/汇报/战争）的 EVA 桌宠。

---

## ✨ 特性

- **卡塞尔执行终端主题**（`@local/kassel-theme`）：冷钢细边、等宽字体、硬阴影、档案柜侧边栏、世界树校徽、输入指令舱
- **EVA 生体遥测 HUD**：九层同心光环（刻度/弧段/十字标定/读数/心电线/投影底座），缓慢运行感
- **EVA 桌宠**（`@local/eva-pet`）：右下角立绘 + hero 欢迎语 + 模型选择器 + 强度滑块，**由真实运行状态驱动**（agent/llm 事件 → 状态机）
- **战争模式**：当模型为 V4 `flash`/`pro` 且推理强度为 `max` 时，EVA 切战争态，主题整体转为暖橙红
- **纯 client.js 视觉**：改风格不用重启 DSH（HMR 即时生效）
- **自包含**：插件内素材走 `import.meta.url` 相对定位，不依赖任何源机路径，复制即用

## 📸 预览

| 主题界面 1 | 主题界面 2 | 主题界面 3 |
|---|---|---|
| ![screenshot1](./screenshots/1.png) | ![screenshot2](./screenshots/2.png) | ![screenshot3](./screenshots/3.png) |

---

## 📦 包结构

```
dsh-kassel-eva/
├── @local/
│   ├── kassel-theme/        ← 卡塞尔主题插件（自包含）
│   │   ├── client.js          视觉层（配色/HUD/输入舱/战争态）
│   │   ├── index.js           host 半（素材路由，import.meta.url 相对解析）
│   │   ├── package.json
│   │   └── assets/            world-tree / 背景图 / hud-ring-layers(HUD_01..09)
│   └── eva-pet/             ← EVA 桌宠插件（自包含）
│       ├── client.js          EVA 立绘/动画切换/hero 欢迎语/控制面板
│       ├── index.js           host 半（素材路由 + Range 分段 + EVA 状态机）
│       ├── package.json
│       └── assets/            eva-idle/think/work/report/war/idle-work.webm + poster.png
├── screenshots/             ← 预览截图
├── cordis.insert.yml        ← 两个插件都要追加的 patch 片段
├── install.ps1              ← 一键安装脚本（或手动安装，见下）
└── README.md
```

---

## 🚀 安装（到另一台 DSH）

DSH 运行 profile 根通常为 `C:\Users\<你的用户名>\.dsh\profiles\`。

### 方式 A：一键脚本
在仓库根目录（含 `install.ps1`）以 PowerShell 运行：
```powershell
# 若 PowerShell 不允许脚本，先：Set-ExecutionPolicy -Scope Process Bypass
./install.ps1
```
（脚本会把 `@local/kassel-theme`、`@local/eva-pet` 复制到目标 `@local` 目录并根据需要追加注册。）

### 方式 B：手动 3 步
**1. 复制插件进 @local**
```powershell
Copy-Item -Recurse -Force ".\@local\kassel-theme" "$HOME\.dsh\profiles\node_modules\@local\kassel-theme"
Copy-Item -Recurse -Force ".\@local\eva-pet"      "$HOME\.dsh\profiles\node_modules\@local\eva-pet"
```

**2. 追加注册到 cordis.patch.yml**
在 `C:\Users\<你的用户名>\.dsh\profiles\web\cordis.patch.yml` 的 `- insert:` 列表里追加（若尚未注册；`cordis.insert.yml` 有现成片段）：
```yaml
    - id: kassel-theme
      name: '@local/kassel-theme'

    - id: eva-pet
      name: '@local/eva-pet'
```

**3. 预检 + 重启**
```powershell
dsh --profile web --dump-config     # 必须 exit 0
# 重启 DSH 后浏览器打开 http://127.0.0.1:3080
```
看到深海军蓝主题 + 右下角 EVA 即成功。

---

## ✅ 安装后验证

主题素材路由（应 200 / image/png）：
```powershell
Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:3080/api/kassel/tree.png'
Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:3080/api/kassel/hud-layer-09.png'
```
桌宠：
```powershell
Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:3080/api/eva-pet/status'   # {"state":"idle"}
Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:3080/api/eva-pet/idle.webm' # video/webm
```

---

## ⚠️ 已知限制

- **版本绑定**：主题依赖 DSH 官方 CSS hash 类（`.pI_x6G_*`、`.wSkVaW_root`、`.uV2eYG_card` 等）。目标机 DSH 与发布版本差异较大时，部分样式可能不命中；版本一致效果等同。
- **战争模式（war）**：触发依赖真实请求命中 `deepseek-v4-flash/pro` + 推理强度 `max`（或桌宠面板 MAX 手动预览）。**当前 war 只实现单一总状态**（整体切换），暂无细分子状态。
- **桌宠 webm 性能**：透明 webm（每状态 5–10MB）尚未深度优化，存在一定卡顿/合成开销。**优化方向**：序列帧（sprite sheet）、静态图 + CSS 变换、压缩 webm、懒加载 + 缓存。

---

## 🗑️ 卸载 / 回滚

先移除 `cordis.patch.yml` 里对应 insert 行，再删 `@local/kassel-theme`、`@local/eva-pet` 实体，重启 DSH。

---

## 📄 License

[MIT](./LICENSE)（如未随包附带 LICENSE，请在发布时一并添加）。

## 🤝 说明

本扩展基于 DeepSeek Harness（DSH）的持久化插件机制构建（`@local` 包 + `cordis.patch.yml` 注册）。角色设定灵感来自《龙族》（卡塞尔学院 / 世界树 / 执行部），仅供主题美化用途。
