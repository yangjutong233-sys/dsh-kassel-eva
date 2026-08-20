/**
 * @local/kassel-theme — Client bundle（持久化版）
 * 卡塞尔执行终端主题：theme.register + CSS 变量层 + 世界树图腾 + 品牌区。
 */
window.__ModuleLoader__.load({
  id: "@local/kassel-theme",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    var React = require("react");

    var inject = ["theme", "slots"];

    var CSS = `
      body[data-ds-dark-theme] {
        --dsw-alias-bg-base: #05070a !important;
        --dsw-alias-bg-layer-1: #090d12 !important;
        --dsw-alias-bg-layer-2: #0d1117 !important;
        --dsw-alias-bg-layer-3: #10151d !important;
        --dsw-alias-bg-overlay: #090d12 !important;
        --dsw-alias-border-l1: rgba(126, 156, 190, 0.26) !important;
        --dsw-alias-border-l2: rgba(126, 156, 190, 0.36) !important;
        --dsw-alias-border-l3: rgba(126, 156, 190, 0.40) !important;
        --dsw-alias-border-l4: rgba(126, 156, 190, 0.52) !important;
        --dsw-alias-border-inverted: rgba(255, 255, 255, 0.08) !important;
        --dsw-alias-brand-primary: #7895b2 !important;
        --dsw-alias-label-primary: #f6f9fd !important;
        --dsw-alias-label-secondary: #b8c4d2 !important;
        --dsw-alias-label-tertiary: #65748a !important;
        --dsw-alias-label-caption: #4d5968 !important;
        --dsw-alias-label-dimmed: #4d5968 !important;
        --dsw-alias-state-business-primary: #7895b2 !important;
        --dsw-alias-button-primary-fill: #7895b2 !important;
        --dsw-alias-button-primary-hover: #a5c0d9 !important;
        --dsw-alias-button-info-fill: #7895b2 !important;
        --dsw-alias-state-error-primary: #8b4a4a !important;
        --dsw-alias-state-error-secondary: #b06660 !important;
        --dsw-alias-state-success-primary: #6fa287 !important;
        --dsw-alias-state-warn-primary: #8d7958 !important;
        --dsw-alias-state-warn-label: #c4a878 !important;
        --dsw-alias-interactive-bg-hover: rgba(126, 156, 190, 0.12) !important;
        --dsw-alias-interactive-bg-active: rgba(126, 156, 190, 0.24) !important;
        --dsw-alias-interactive-bg-hover-accent: rgba(126, 156, 190, 0.30) !important;
        --dsw-specific-sidebar-fill: #06090d !important;
        --dsw-specific-sidebar-nav-item-active: #101a26 !important;
        --dsw-specific-sidebar-nav-item-active-accent: #a5c0d9 !important;
        --dsw-specific-sidebar-nav-item-hover: #0c1118 !important;
        --dsw-specific-input-major: #070a0e !important;
        --dsw-specific-menu: #090d12 !important;
        --dsw-specific-selector: #080b10 !important;
        --dsw-alias-bg-mask-1: rgba(0, 0, 0, 0.62) !important;
        --dsw-alias-markdown-code-block: #070a0e !important;
        --dsw-alias-markdown-code-block-banner: #090d12 !important;
        --dsw-alias-markdown-inline-code: #0d1117 !important;
        --dsw-alias-markdown-placeholder: #090d12 !important;
        --dsw-alias-scrollbar-bg-l1: rgba(126, 156, 190, 0.24) !important;
        --dsw-alias-scrollbar-bg-l2: rgba(126, 156, 190, 0.32) !important;
        --dsw-alias-scrollbar-hover-l1: rgba(126, 156, 190, 0.44) !important;
        --dsw-alias-scrollbar-hover-l2: rgba(126, 156, 190, 0.58) !important;
        /* 硬阴影：1px 冷钢边 + 深投影，替代官方柔和浮起 */
        --dsw-shadow-lv1: 0 0 0 1px rgba(126, 156, 190, 0.16), 0 2px 6px rgba(0, 0, 0, 0.35) !important;
        --dsw-shadow-lv1-blur: 0 0 0 1px rgba(126, 156, 190, 0.14), 0 4px 10px rgba(0, 0, 0, 0.30) !important;
        --dsw-shadow-lv2: 0 0 0 1px rgba(126, 156, 190, 0.22), 0 4px 14px rgba(0, 0, 0, 0.45) !important;
        --dsw-shadow-lv3: 0 0 0 1px rgba(126, 156, 190, 0.30), 0 8px 24px rgba(0, 0, 0, 0.55) !important;
        /* 对话区与头部（轨迹按钮）左对齐：去掉 composer/消息区的侧向内缩 */
        --dsh-composer-side-clearance: 0px !important;
      }
      /* EVA 战争态：沿用 eva-pet 的暖橙红色板，仅替换主题视觉变量与材质。 */
      html[data-eva-mode='war'] body[data-ds-dark-theme] {
        --dsw-alias-bg-base: #090304 !important;
        --dsw-alias-bg-layer-1: #130607 !important;
        --dsw-alias-bg-layer-2: #1c090a !important;
        --dsw-alias-bg-layer-3: #26100d !important;
        --dsw-alias-bg-overlay: #160708 !important;
        --dsw-alias-border-l1: rgba(255,116,70,.28) !important;
        --dsw-alias-border-l2: rgba(255,124,74,.40) !important;
        --dsw-alias-border-l3: rgba(255,136,84,.50) !important;
        --dsw-alias-border-l4: rgba(255,151,99,.62) !important;
        --dsw-alias-brand-primary: #ff5a2a !important;
        --dsw-alias-label-primary: #fff3ee !important;
        --dsw-alias-label-secondary: #edc5ba !important;
        --dsw-alias-label-tertiary: #9d665d !important;
        --dsw-alias-label-caption: #70443e !important;
        --dsw-alias-label-dimmed: #70443e !important;
        --dsw-alias-state-business-primary: #ff5a2a !important;
        --dsw-alias-button-primary-fill: #d84928 !important;
        --dsw-alias-button-primary-hover: #ff825a !important;
        --dsw-alias-button-info-fill: #d84928 !important;
        --dsw-alias-interactive-bg-hover: rgba(255,97,51,.14) !important;
        --dsw-alias-interactive-bg-active: rgba(255,97,51,.27) !important;
        --dsw-alias-interactive-bg-hover-accent: rgba(255,112,61,.36) !important;
        --dsw-specific-sidebar-fill: #0d0405 !important;
        --dsw-specific-sidebar-nav-item-active: #2a0c0b !important;
        --dsw-specific-sidebar-nav-item-active-accent: #ff9a77 !important;
        --dsw-specific-sidebar-nav-item-hover: #1a0809 !important;
        --dsw-specific-input-major: #110506 !important;
        --dsw-specific-menu: #160708 !important;
        --dsw-specific-selector: #120506 !important;
        --dsw-alias-scrollbar-bg-l1: rgba(255,110,65,.30) !important;
        --dsw-alias-scrollbar-bg-l2: rgba(255,120,72,.42) !important;
        --dsw-alias-scrollbar-hover-l1: rgba(255,128,78,.56) !important;
        --dsw-alias-scrollbar-hover-l2: rgba(255,142,91,.70) !important;
        --dsw-shadow-lv1: 0 0 0 1px rgba(255,111,65,.18), 0 2px 8px rgba(35,0,0,.48) !important;
        --dsw-shadow-lv2: 0 0 0 1px rgba(255,111,65,.28), 0 5px 18px rgba(35,0,0,.58) !important;
        --dsw-shadow-lv3: 0 0 0 1px rgba(255,125,75,.38), 0 9px 28px rgba(35,0,0,.68) !important;
      }
      html[data-eva-mode='war'] .pI_x6G_frame { background-color: #0c0304 !important; background-image: linear-gradient(rgba(82,7,7,.72), rgba(24,3,4,.86)), url('/api/kassel/terminal-background-v1.png') !important; background-blend-mode: color, normal; }
      html[data-eva-mode='war'] .pI_x6G_sidebarCol { background: linear-gradient(160deg, rgba(48,10,10,.985), rgba(16,4,5,.99) 62%, rgba(36,8,8,.99)) !important; border-right-color: rgba(255,111,64,.46) !important; box-shadow: inset -1px 0 0 rgba(255,188,161,.08), 8px 0 28px rgba(35,0,0,.30); }
      html[data-eva-mode='war'] .pI_x6G_sidebarCol::before { border-color: rgba(255,111,64,.30); box-shadow: inset 0 0 20px rgba(180,39,21,.08); }
      html[data-eva-mode='war'] .wSkVaW_root { background: linear-gradient(135deg, rgba(38,9,10,.84), rgba(11,3,4,.90) 58%, rgba(48,10,9,.80)) !important; box-shadow: inset 0 0 0 1px rgba(245,95,55,.26), inset 0 1px 0 rgba(255,194,168,.08), inset 0 -1px 0 rgba(170,50,32,.22); }
      html[data-eva-mode='war'] .uV2eYG_card, html[data-eva-mode='war'] .bqrRRG_card, html[data-eva-mode='war'] .lXshSW_root, html[data-eva-mode='war'] ._7yHdaG_panel { background: linear-gradient(105deg, rgba(57,12,11,.97), rgba(13,3,4,.99) 38%, rgba(43,9,8,.96)) !important; border-color: rgba(255,119,69,.48) !important; box-shadow: inset 0 0 0 1px rgba(255,127,78,.14), inset 0 1px 0 rgba(255,209,190,.08), 0 14px 36px rgba(35,0,0,.52) !important; }
      html[data-eva-mode='war'] .uV2eYG_card::before { color: rgba(255,190,164,.78); text-shadow: 0 0 10px rgba(255,86,42,.34); }
      html[data-eva-mode='war'] .uV2eYG_card::after { filter: hue-rotate(152deg) saturate(1.35) brightness(1.16); }
      html[data-eva-mode='war'] .Md3f7G_column { background: linear-gradient(135deg, rgba(60,13,12,.44), rgba(13,3,4,.20) 72%) !important; outline-color: rgba(255,127,78,.46); box-shadow: inset 0 1px 0 rgba(255,211,192,.09), inset 0 -22px 42px rgba(22,0,2,.20), 0 0 0 1px rgba(18,2,3,.86); }
      html[data-eva-mode='war'] .Md3f7G_column::after { filter: hue-rotate(152deg) saturate(1.35) brightness(1.15); }
      html[data-eva-mode='war'] .hHd-Xa_newSession { color: rgba(255,239,232,.96) !important; background: linear-gradient(105deg, rgba(81,20,16,.94), rgba(28,6,7,.96) 58%, rgba(63,14,12,.94)) !important; border-color: rgba(255,126,75,.60) !important; box-shadow: inset 0 1px 0 rgba(255,220,205,.10), 0 6px 16px rgba(35,0,0,.34) !important; }
      html[data-eva-mode='war'] .hHd-Xa_newSession::before { background: radial-gradient(ellipse 11px 15px at 1px 100%, rgba(255,193,151,.98) 0%, rgba(255,99,54,.64) 25%, rgba(179,35,22,.30) 50%, transparent 80%); }
      html[data-eva-mode='war'] .YDXeBa_sessionRow.YDXeBa_selected { background: linear-gradient(90deg, rgba(175,44,28,.42), rgba(75,16,15,.30) 64%, rgba(22,4,5,.10)) !important; border-color: rgba(255,126,76,.54); box-shadow: inset 2px 0 0 rgba(255,170,126,.98), inset 0 1px 0 rgba(255,224,210,.10), 0 0 12px rgba(220,52,29,.18); }
      html[data-eva-mode='war'] .YDXeBa_sessionRow.YDXeBa_selected::after { background: #ff9d76; box-shadow: 0 0 7px rgba(255,108,63,.92); }
      html[data-eva-mode='war'] .kassel-hud-asset { filter: hue-rotate(152deg) saturate(1.4) brightness(1.20) contrast(1.08) drop-shadow(0 0 7px rgba(255,81,39,.34)); }
      html[data-eva-mode='war'] .kassel-hud-readout { color: rgba(255,204,184,.84); text-shadow: 0 0 12px rgba(255,83,40,.40); }
      html[data-eva-mode='war'] .kassel-hud-readout b { color: #ff794c; }
      html[data-eva-mode='war'] .kassel-hud-readout::after { background: linear-gradient(90deg, rgba(255,157,113,.08), rgba(255,119,71,.78)); box-shadow: 0 0 7px rgba(255,75,35,.42); }
      html[data-eva-mode='war'] .kassel-hud-heartbeat path { stroke: #ff8560; filter: drop-shadow(0 0 3px rgba(255,80,37,.72)); }
      html[data-eva-mode='war'] .kassel-hud-ground-platform { border-color: rgba(255,126,74,.60); box-shadow: 0 0 15px rgba(255,71,31,.42), inset 0 0 12px rgba(255,101,57,.18); }
      html[data-eva-mode='war'] .kassel-eva-telemetry { display: none !important; }
      html[data-eva-mode='war'] .kassel-watermark-shift img { filter: hue-rotate(152deg) saturate(1.28) brightness(1.05); }
      html[data-eva-mode='war'] ::selection { background: rgba(255,85,42,.50); }
      html[data-eva-mode='war'] :focus-visible { outline-color: rgba(255,139,91,.94); }
      /* 对话列是本页所有会话组件的横向基准。 */
      .wSkVaW_root { --kassel-dialogue-column-offset: 60px; }
      /* 正文比输入框窄 32px：先左右各内收 16px，再随交互列右移 10px。 */
      .Md3f7G_column { margin-left: calc(var(--kassel-dialogue-column-offset) + 26px) !important; margin-right: auto !important; }
      /* 输入框：改用容器内边距定位，移除此前相互抵消的负 margin 与 card 偏移。 */
      .uV2eYG_root { margin-left: 0 !important; padding: 0 var(--dsh-composer-side-clearance) 8px calc(var(--dsh-composer-side-clearance) + var(--kassel-dialogue-column-offset) + 16px) !important; align-items: flex-start !important; transform: translateX(10px); }
      .uV2eYG_card { margin-left: 0 !important; }
      /* 模型选择按钮左移（父容器 display:contents，margin 无效，用 transform） */
      ._7KE1Ra_root { position: relative !important; left: -320px !important; transform: none !important; }
      /* EVA 的模型选择器只在新对话页移到 Workspace Write 右侧，避开立绘。 */
      .uV2eYG_root.uV2eYG_hero .eva-model-select-root { position: relative !important; left: -320px !important; transform: none !important; }
      /* 框架 data-sidebar-collapsed 与主列网格在同一次渲染更新，EVA 因此可与 Hero 同帧起步。 */
      .eva-hero-pet, .eva-hero-greeting, .kassel-watermark-shift { transition: transform var(--ds-transition-duration-slow) var(--ds-ease-in-out); }
      .pI_x6G_frame[data-sidebar-collapsed] .eva-hero-pet, .pI_x6G_frame[data-sidebar-collapsed] .eva-hero-greeting, .pI_x6G_frame[data-sidebar-collapsed] .kassel-watermark-shift { transform: translateX(-112px); }
      /* 收起侧栏后世界树保持稳定；不在悬停时切换回官方面板图标。 */
      .hHd-Xa_collapsed .hHd-Xa_toggle:hover .hHd-Xa_railFish { display: block !important; }
      .hHd-Xa_collapsed .hHd-Xa_toggle:hover .hHd-Xa_panelIcon { display: none !important; }
      .hHd-Xa_collapsed .hHd-Xa_toggle, .hHd-Xa_collapsed .hHd-Xa_toggle:hover, .hHd-Xa_collapsed .hHd-Xa_toggle:focus, .hHd-Xa_collapsed .hHd-Xa_toggle:focus-visible { background: transparent !important; border-color: transparent !important; box-shadow: none !important; outline: none !important; }
      /* 左上角品牌仍可点击新建会话，但不显示悬停/键盘焦点的蓝色外框。 */
      .hHd-Xa_brand, .hHd-Xa_brand:hover, .hHd-Xa_brand:focus, .hHd-Xa_brand:focus-visible { background: transparent !important; border-color: transparent !important; box-shadow: none !important; outline: none !important; }
      /* 收起态固态插件入口的终端提示：与 36px 按钮分离，避免遮挡图标。 */
      .kassel-plugin-control { position: relative; }
      .hHd-Xa_collapsed .kassel-plugin-control::after { content: attr(data-tip); position: absolute; left: calc(100% + 8px); bottom: 50%; transform: translateY(50%); z-index: 40; pointer-events: none; opacity: 0; white-space: nowrap; padding: 5px 8px; color: #e7edf5; background: rgba(6,9,13,.96); border: 1px solid rgba(126,156,190,.45); box-shadow: 0 5px 16px rgba(0,0,0,.45); font-family: "Cascadia Mono",Consolas,"Microsoft YaHei",monospace; font-size: 10px; line-height: 14px; letter-spacing: .2px; transition: opacity .12s linear; }
      .hHd-Xa_collapsed .kassel-plugin-control:hover::after, .hHd-Xa_collapsed .kassel-plugin-control:focus-visible::after { opacity: 1; }
      /* 回到底部按钮左移，对齐消息列右缘 */
      button.Md3f7G_toBottom { transform: translateX(-335px) !important; }
      /* 会话统计条：使用与输入框相同的宽度，并将整行数值居中。 */
      .FJxK0a_root { align-self: flex-start !important; width: var(--dsh-composer-card-max-width) !important; max-width: var(--dsh-composer-card-max-width) !important; margin-left: 0 !important; margin-right: 0 !important; padding: 4px 0 0 !important; text-align: center !important; font-size: 10px !important; letter-spacing: -0.2px; white-space: nowrap !important; overflow: visible !important; text-overflow: clip !important; transform: none !important; }
      /* 任务状态条比输入框窄 32px，左右各补 16px，使其与输入框同轴居中。 */
      .lXshSW_root { margin-left: calc(var(--dsh-composer-side-clearance) + var(--kassel-dialogue-column-offset) + 32px) !important; margin-right: auto !important; overflow: visible !important; }
      /* 排队消息面板与任务状态条属于同一个 dock，使用同一基准。 */
      ._7yHdaG_dock { margin-left: calc(var(--dsh-composer-side-clearance) + var(--kassel-dialogue-column-offset) + 16px) !important; margin-right: auto !important; }
      /* hero 工作区/模式行移到输入框下方 */
      .wSkVaW_composerStack { display: flex !important; flex-direction: column !important; }
      .wSkVaW_heroWorkspaceRow { order: 2 !important; }
      /* hero（新对话）页恢复居中：撤销对齐偏移；margin-top 补偿工作区行下移后输入框的上移量 */
      .uV2eYG_root.uV2eYG_hero { margin-left: 0 !important; padding: 0 var(--dsh-composer-side-clearance) 8px !important; align-items: center !important; margin-top: 28px !important; transform: translateX(0); }
      .uV2eYG_root.uV2eYG_hero .uV2eYG_card { margin-left: 0 !important; }
      /* 确认框（user-questions 弹窗，渲染于 composer 区）靠左，与输入框同列 */
      .Mbwy4a_frame { justify-content: flex-start !important; }
      .Mbwy4a_card { margin-left: 86px !important; }
      /* 工具权限申请框与 748px 正文列同轴，不再默认页面居中。 */
      .bqrRRG_root { padding: 8px var(--dsh-composer-side-clearance) 12px calc(var(--dsh-composer-side-clearance) + var(--kassel-dialogue-column-offset) + 42px) !important; align-items: flex-start !important; }
      /* 终端化：全局直角收锐（去掉胶囊与圆角卡片） */
      * { border-radius: 0 !important; }
      ::-webkit-scrollbar { width: 6px; height: 6px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: rgba(126, 156, 190, 0.30); border-radius: 0; }
      ::-webkit-scrollbar-thumb:hover { background: rgba(126, 156, 190, 0.52); }
      ::-webkit-scrollbar-corner { background: transparent; }
      * { -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
      /* 全局等宽：终端灵魂——西文/数字等宽，中文回退黑体 */
      body {
        font-variant-numeric: tabular-nums;
        font-family: "Cascadia Mono", "JetBrains Mono", Consolas, "SF Mono", "Liberation Mono", "Microsoft YaHei", "PingFang SC", monospace !important;
      }
      ::selection { background: rgba(120, 149, 178, 0.45); }
      :focus-visible { outline: 2px solid rgba(120, 149, 178, 0.90); outline-offset: 1px; }
      button, [role='button'], a, [tabindex] {
        transition: background-color 0.08s linear, border-color 0.08s linear, color 0.08s linear, opacity 0.08s linear, box-shadow 0.08s linear;
      }
      /* 主按钮冷光：hover 时冷钢描边 + 冷蓝辉光（终端执行键） */
      button:hover, [role='button']:hover {
        box-shadow: 0 0 0 1px rgba(126, 156, 190, 0.45), 0 0 14px rgba(120, 149, 178, 0.35) !important;
      }
      /* 顶部冷光条：执行终端开机线 */
      body::after {
        content: '';
        position: fixed;
        top: 0; left: 0; right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(120, 149, 178, 0.60), transparent);
        z-index: 9999;
        pointer-events: none;
      }
      /* 背景必须落在 AppFrame 的内容底层：body 的 z-index 伪元素会覆盖未分层的侧栏。 */
      body::before { display: none !important; }
      .pI_x6G_frame {
        background-color: #03070c !important;
        background-image:
          linear-gradient(90deg, rgba(3,8,14,.22) 0%, rgba(3,8,14,.08) 45%, rgba(3,8,14,.18) 100%),
          linear-gradient(180deg, rgba(2,7,12,.14), rgba(2,7,12,.36)),
          url('/api/kassel/terminal-background-v1.png');
        background-position: center;
        background-size: cover;
        background-repeat: no-repeat;
      }
      /* 材质层：侧栏是冷钢档案柜，主区保留深空留白；不改变任何布局尺寸。 */
      .pI_x6G_sidebarCol { background: linear-gradient(180deg, rgba(12,18,26,.98), rgba(5,8,12,.98)) !important; }
      .wSkVaW_root { background: linear-gradient(135deg, rgba(7,11,16,.92), rgba(5,7,10,.88) 56%, rgba(10,16,23,.90)) !important; }
      .uV2eYG_card, .bqrRRG_card, .lXshSW_root, ._7yHdaG_panel {
        background: linear-gradient(145deg, rgba(13,20,29,.96), rgba(6,10,15,.96) 58%, rgba(10,16,23,.96)) !important;
        border-color: rgba(132,166,201,.34) !important;
        box-shadow: inset 0 1px 0 rgba(194,217,238,.045), 0 8px 24px rgba(0,0,0,.28) !important;
      }
      .uV2eYG_card:focus-within { border-color: rgba(157,193,226,.68) !important; box-shadow: inset 0 1px 0 rgba(210,228,244,.08), 0 0 0 1px rgba(107,150,190,.17), 0 10px 28px rgba(0,0,0,.38) !important; }
      /* 概念图的舱体分区：侧栏/主区/正文都使用薄冷钢框，绝不靠大面积荧光填色。 */
      .pI_x6G_sidebarCol { position: relative; background: linear-gradient(160deg, rgba(13,24,36,.985), rgba(5,9,14,.99) 62%, rgba(9,16,24,.99)) !important; border-right: 1px solid rgba(126,176,214,.38) !important; box-shadow: inset -1px 0 0 rgba(190,221,243,.05), 8px 0 28px rgba(0,0,0,.22); }
      .pI_x6G_sidebarCol::before { content: ''; position: absolute; z-index: 4; pointer-events: none; inset: 11px 9px 11px 11px; border: 1px solid rgba(110,166,207,.24); clip-path: polygon(9px 0, calc(100% - 9px) 0, 100% 9px, 100% calc(100% - 9px), calc(100% - 9px) 100%, 9px 100%, 0 calc(100% - 9px), 0 9px); box-shadow: inset 0 0 20px rgba(57,104,143,.045); }
      .pI_x6G_sidebarCol::after { content: ''; position: absolute; z-index: 4; pointer-events: none; top: 88px; left: 14px; right: 14px; height: 1px; background: linear-gradient(90deg, transparent, rgba(142,197,234,.46), transparent); opacity: .7; }
      .hHd-Xa_root { background: transparent !important; }
      /* 侧边栏 = 档案导航舱：不改变树结构与宽度，只收紧视觉层级。 */
      .hHd-Xa_root { padding: 12px 16px 12px 15px !important; }
      .pI_x6G_sidebarCol::after { display: none !important; }
      .hHd-Xa_logoRow { height: 56px !important; margin: 0 0 8px !important; padding: 6px 2px 8px 4px !important; border-bottom: none !important; }
      .hHd-Xa_brand { min-height: 42px; }
      .hHd-Xa_newSession { position: relative; height: 42px !important; margin: 4px 2px 14px !important; padding: 8px 15px !important; color: rgba(225,239,249,.94) !important; background: linear-gradient(105deg, rgba(22,40,58,.94), rgba(9,16,25,.94) 58%, rgba(15,29,42,.93)) !important; border: 1px solid rgba(119,174,215,.42) !important; box-shadow: inset 0 1px 0 rgba(204,231,249,.08), 0 6px 16px rgba(0,0,0,.28) !important; font-size: 13px !important; letter-spacing: .08em; }
      .hHd-Xa_newSession::before { content: ''; position: absolute; pointer-events: none; left: -1px; bottom: -5px; width: 58px; height: 30px; background: radial-gradient(ellipse 11px 15px at 1px 100%, rgba(157,223,255,.98) 0%, rgba(106,194,242,.56) 22%, rgba(59,132,183,.22) 46%, transparent 78%); filter: blur(.2px); opacity: .9; }
      .hHd-Xa_newSession::after { content: ''; position: absolute; top: 6px; right: 7px; width: 5px; height: 5px; border-top: 1px solid rgba(164,214,243,.72); border-right: 1px solid rgba(164,214,243,.72); opacity: .8; }
      .hHd-Xa_newSession:hover { background: linear-gradient(105deg, rgba(29,53,76,.98), rgba(11,22,33,.98) 58%, rgba(19,37,53,.98)) !important; border-color: rgba(151,205,239,.68) !important; box-shadow: inset 0 1px 0 rgba(220,241,252,.12), 0 0 15px rgba(82,159,208,.16) !important; }
      .hHd-Xa_newSession:hover::before { opacity: 1; filter: brightness(1.15) blur(.2px); }
      .hHd-Xa_regionArea { margin-left: -2px !important; margin-right: -8px !important; padding-left: 2px !important; }
      .qDHVXG_sectionHeader { height: 34px !important; margin: 4px 0 7px !important; padding: 0 5px 0 7px !important; color: rgba(151,186,211,.72) !important; border-bottom: 1px solid rgba(116,164,198,.16); border-radius: 0 !important; }
      .qDHVXG_sectionLabel { font-size: 11px !important; font-weight: 600; letter-spacing: .14em; text-shadow: 0 0 8px rgba(103,174,218,.15); }
      .qDHVXG_iconButton, .qDHVXG_searchButton { color: rgba(166,198,220,.7) !important; }
      .qDHVXG_iconButton:hover, .qDHVXG_searchButton:hover { color: rgba(217,236,248,.96) !important; background: rgba(103,160,199,.12) !important; }
      .qDHVXG_searchExpanded { background: rgba(7,14,21,.86) !important; border-color: rgba(125,180,219,.36) !important; border-radius: 2px !important; }
      .qDHVXG_list { padding-bottom: 12px !important; }
      .qDHVXG_groupSection + .qDHVXG_groupSection { margin-top: 7px !important; }
      .YDXeBa_projectRow { height: 36px !important; margin: 0 2px !important; padding: 0 8px !important; color: rgba(192,216,232,.86) !important; border-bottom: 1px solid rgba(92,137,171,.11); }
      .YDXeBa_projectRow:hover { background: linear-gradient(90deg, rgba(69,124,160,.16), rgba(17,31,44,.08) 72%, transparent) !important; }
      .YDXeBa_projectRow .YDXeBa_title { font-size: 12px !important; font-weight: 600; letter-spacing: .035em; }
      .YDXeBa_projectRow .YDXeBa_folder, .YDXeBa_projectRow .YDXeBa_chevron { color: rgba(130,180,214,.72) !important; }
      .YDXeBa_sessionRow { position: relative; height: 34px !important; margin: 1px 2px !important; padding: 0 9px !important; color: rgba(180,201,216,.82) !important; border: 1px solid transparent; }
      .YDXeBa_sessionRow:hover { color: rgba(224,237,246,.95) !important; background: linear-gradient(90deg, rgba(57,112,151,.15), rgba(15,28,40,.10) 76%, transparent) !important; border-color: rgba(102,158,196,.18); }
      .YDXeBa_sessionRow.YDXeBa_selected { color: rgba(232,243,251,.98) !important; background: linear-gradient(90deg, rgba(64,131,176,.34), rgba(24,49,69,.25) 64%, rgba(10,18,27,.10)) !important; border-color: rgba(123,186,225,.38); box-shadow: inset 2px 0 0 rgba(135,211,252,.98), inset 0 1px 0 rgba(211,239,255,.08), 0 0 12px rgba(49,128,184,.11); }
      .YDXeBa_sessionRow.YDXeBa_selected::after { content: ''; position: absolute; top: 50%; right: 8px; width: 4px; height: 4px; transform: translateY(-50%); background: #9edaff; box-shadow: 0 0 7px rgba(112,204,252,.92); }
      .YDXeBa_sessionRow .YDXeBa_title { font-size: 12px !important; line-height: 20px !important; }
      .YDXeBa_sessionRow .YDXeBa_time, .YDXeBa_sessionRow .YDXeBa_meta { color: rgba(115,148,172,.76) !important; font-size: 10px !important; }
      /* 档案列表不显示相对交互时间，标题保留完整横向空间。 */
      .YDXeBa_sessionRow .YDXeBa_time { display: none !important; }
      .YDXeBa_sessionRow .YDXeBa_slot { color: rgba(117,170,207,.68) !important; }
      .hHd-Xa_footArea { margin: 8px 2px 0 !important; padding: 10px 2px 0 !important; border-top: 1px solid rgba(115,168,204,.20); background: linear-gradient(180deg, rgba(12,22,31,.12), transparent) !important; }
      .hHd-Xa_footerActions { gap: 4px; padding: 0 3px 6px; }
      .hHd-Xa_settingsArea > button { width: 100%; justify-content: flex-start; color: rgba(166,194,213,.76) !important; border: 1px solid transparent; padding: 7px 8px !important; font-size: 12px !important; }
      .hHd-Xa_settingsArea > button:hover { color: rgba(225,239,248,.95) !important; background: rgba(68,123,160,.13) !important; border-color: rgba(112,168,204,.22); }
      /* 收起态只保留一列 36px 图标：展开态内框、按钮角标和横向插件排列都会造成杂线/错位。 */
      .pI_x6G_frame[data-sidebar-collapsed] .pI_x6G_sidebarCol::before, .pI_x6G_frame[data-sidebar-collapsed] .pI_x6G_sidebarCol::after { display: none !important; }
      .hHd-Xa_root.hHd-Xa_collapsed { padding: 18px 10px 8px !important; align-items: center; }
      .hHd-Xa_collapsed .hHd-Xa_logoRow, .hHd-Xa_collapsed .hHd-Xa_newSession, .hHd-Xa_collapsed .hHd-Xa_footArea { width: 36px !important; align-self: center !important; }
      .hHd-Xa_root.hHd-Xa_collapsed .hHd-Xa_logoRow { transform: translateX(var(--kassel-rail-tree-x, -4px)) scale(var(--kassel-rail-tree-scale, 1)); transform-origin: center top; }
      .hHd-Xa_root.hHd-Xa_collapsed .hHd-Xa_newSession { width: 36px !important; height: 36px !important; min-height: 36px !important; margin: 0 0 12px !important; padding: 0 !important; gap: 0 !important; background: transparent !important; border-color: transparent !important; box-shadow: none !important; transform: translateX(var(--kassel-rail-new-x, 0px)) scale(var(--kassel-rail-new-scale, 1)); transform-origin: center top; }
      .hHd-Xa_root.hHd-Xa_collapsed .hHd-Xa_iconButton { width: 36px !important; height: 36px !important; min-width: 36px !important; min-height: 36px !important; padding: 0 !important; box-sizing: border-box; }
      .hHd-Xa_collapsed .hHd-Xa_newSession::before, .hHd-Xa_collapsed .hHd-Xa_newSession::after { display: none !important; }
      .hHd-Xa_collapsed .hHd-Xa_footerActions { width: 36px !important; flex-direction: column; align-items: center; gap: 4px; }
      .hHd-Xa_collapsed .hHd-Xa_settingsArea { width: 36px !important; }
      .hHd-Xa_collapsed .hHd-Xa_settingsArea > button { width: 36px !important; min-width: 36px !important; height: 36px !important; justify-content: center !important; padding: 0 !important; }
      .hHd-Xa_root.hHd-Xa_collapsed > [data-dsh-taskboard-entry] { width: 36px !important; height: 36px !important; min-width: 36px !important; min-height: 36px !important; flex: 0 0 36px !important; align-self: center !important; justify-content: center !important; margin: 0 0 12px !important; padding: 0 !important; transform: translateX(var(--kassel-rail-task-x, 0px)) scale(var(--kassel-rail-task-scale, 1)); transform-origin: center top; }
      .hHd-Xa_root.hHd-Xa_collapsed > [data-dsh-taskboard-entry] ._7D6uKa_entryIcon svg { width: 18px !important; height: 18px !important; }
      .hHd-Xa_root.hHd-Xa_collapsed > [data-dsh-taskboard-entry] ._7D6uKa_entryLabel { display: none !important; }
      /* 搜索与“添加工作区”属于同一官方轨，但只对各自入口变换，绝不互相继承缩放。 */
      .hHd-Xa_root.hHd-Xa_collapsed .qDHVXG_root.qDHVXG_rail { width: 36px !important; align-self: center !important; padding-right: 0 !important; }
      .hHd-Xa_root.hHd-Xa_collapsed .qDHVXG_rail .qDHVXG_search { transform: translateX(calc(2px + var(--kassel-rail-search-x, -2px))) scale(var(--kassel-rail-search-scale, 1)); transform-origin: center; }
      /* “添加工作区”是官方搜索轨 headerActions 内的独立按钮，单独校准。 */
      .hHd-Xa_root.hHd-Xa_collapsed .qDHVXG_rail .qDHVXG_headerActions .qDHVXG_iconButton { transform: translateX(var(--kassel-rail-workspace-x, -9px)) scale(var(--kassel-rail-workspace-scale, 1)); transform-origin: center; }
      .wSkVaW_root { background: linear-gradient(135deg, rgba(8,15,23,.78), rgba(4,8,13,.83) 58%, rgba(9,18,28,.76)) !important; box-shadow: inset 0 0 0 1px rgba(102,154,194,.18), inset 0 1px 0 rgba(189,219,241,.06), inset 0 -1px 0 rgba(77,121,158,.17); }
      /* 正文舱不挤压内容：只有 outline、角部短线与极低亮的读取材质。 */
      .Md3f7G_column { position: relative !important; isolation: isolate; background: linear-gradient(135deg, rgba(15,28,41,.46), rgba(5,10,16,.18) 72%) !important; outline: 1px solid rgba(127,177,216,.34); outline-offset: 8px; box-shadow: inset 0 1px 0 rgba(193,222,242,.075), inset 0 -22px 42px rgba(4,9,15,.13), 0 0 0 1px rgba(5,10,16,.82); }
      .Md3f7G_column::after { content: ''; position: absolute; z-index: -1; pointer-events: none; inset: -8px; background: linear-gradient(90deg, rgba(151,205,238,.9) 0 34px, transparent 34px calc(100% - 34px), rgba(151,205,238,.9) calc(100% - 34px)) top / 100% 1px no-repeat, linear-gradient(90deg, rgba(116,169,207,.38) 0 14px, transparent 14px calc(100% - 14px), rgba(116,169,207,.38) calc(100% - 14px)) bottom / 100% 1px no-repeat; opacity: .88; }
      /* 思考过程是辅助信息：只压低官方 Think disclosure，不触及正式 Markdown 回复。 */
      .QWLzlG_root[data-variant='think'] { opacity: .62; }
      .QWLzlG_root[data-variant='think'] .QWLzlG_title, .QWLzlG_root[data-variant='think'] .QWLzlG_summary { font-size: 11px !important; line-height: 18px !important; }
      .QWLzlG_root[data-variant='think'] .QWLzlG_thinkBody { padding: 2px 0 3px 20px !important; font-size: 12px !important; line-height: 1.7 !important; color: var(--dsw-alias-label-tertiary) !important; }
      /* 指令输入框为有倒角的“COMMAND INTAKE”舱，角标、内衬和扫描线全部在卡片内部，不改变外部排版。 */
      .uV2eYG_card { position: relative !important; overflow: visible !important; clip-path: none !important; border-radius: 2px !important; background: linear-gradient(105deg, rgba(13,27,40,.97), rgba(5,10,16,.99) 38%, rgba(10,20,30,.96)) !important; border-color: rgba(112,161,194,.38) !important; box-shadow: inset 0 0 0 1px rgba(110,159,194,.10), inset 0 1px 0 rgba(210,232,246,.06), 0 0 0 1px rgba(37,64,88,.30), 0 14px 36px rgba(0,0,0,.44) !important; }
      .uV2eYG_card::before { content: 'COMMAND INTAKE  //  READY'; position: absolute; z-index: 2; pointer-events: none; top: 7px; left: 17px; color: rgba(177,211,235,.62); font-family: "Cascadia Mono",Consolas,monospace; font-size: 9px; font-weight: 600; letter-spacing: .13em; line-height: 12px; text-shadow: 0 0 10px rgba(113,185,232,.18); }
      .uV2eYG_card::after { content: ''; position: absolute; z-index: 2; pointer-events: none; left: 16px; right: 16px; bottom: 6px; height: 2px; opacity: .60; background-image: linear-gradient(90deg, transparent 0 34px, rgba(67,123,161,.10) 72px, rgba(94,165,209,.42) 138px, rgba(130,205,244,.92) 206px, rgba(105,179,223,.44) 272px, rgba(63,118,156,.12) 348px, transparent 420px), linear-gradient(90deg, transparent 0 72px, rgba(74,139,180,.10) 116px, rgba(100,174,215,.30) 178px, rgba(126,196,233,.44) 236px, rgba(73,137,177,.16) 316px, transparent 420px); background-size: 420px 100%, 420px 100%; background-position: 420px 0, 210px 0; animation: kassel-signal-wave 7.2s linear infinite; }
      .uV2eYG_card:focus-within { border-color: rgba(136,187,219,.68) !important; box-shadow: inset 0 0 0 1px rgba(126,180,215,.16), inset 0 1px 0 rgba(220,239,250,.09), 0 0 15px rgba(63,128,172,.11), 0 14px 36px rgba(0,0,0,.44) !important; }
      .uV2eYG_card:focus-within::after { animation-duration: 4s; filter: brightness(1.18); }
      /* DSH 用 backdrop 显示高亮文字、textarea 只接管输入/选区；textarea 不能有可见字色，否则两层会重影。 */
      body[data-ds-dark-theme] .uV2eYG_card textarea { position: absolute !important; inset: 0 !important; z-index: 3 !important; padding: 4px 12px 0 16px !important; color: transparent !important; -webkit-text-fill-color: transparent !important; caret-color: #91aec7 !important; background: transparent !important; text-shadow: none !important; -webkit-text-stroke: 0 transparent !important; filter: none !important; transform: none !important; opacity: 1 !important; }
      /* 世界树只是校徽水印：去除所有圆环/刻度，保持原有坐标与安静的呼吸。 */
      .kassel-watermark-shift::before, .kassel-watermark-shift::after { display: none !important; }
      /* EVA 生命体遥测台：所有读数在角色下层，角色、交互和当前位置均不受影响。 */
      .kassel-eva-telemetry { --kassel-hud-x: 57px; --kassel-hud-y: 0px; --kassel-hud-scale: .8; position: fixed; z-index: 1; left: calc(50% + 530px); top: calc(50% - 36px); width: 690px; height: 690px; pointer-events: none; transform: translate(-50%, -50%) translate(var(--kassel-hud-x), var(--kassel-hud-y)) scale(var(--kassel-hud-scale)); transform-origin: center; transition: transform var(--ds-transition-duration-slow) var(--ds-ease-in-out); }
      /* 收起侧边栏只移动 EVA/世界树，不移动 EVA 背后的 HUD 圆环。 */
      .kassel-eva-telemetry .kassel-hud-ring { position: absolute; box-sizing: border-box; border-radius: 50% !important; pointer-events: none; }
      /* 低亮玻璃底板与断续弧：增加仪表的机械分区，不用高亮完整圆环堆砌。 */
      .kassel-hud-glass { position: absolute; inset: 73px; box-sizing: border-box; border-radius: 50% !important; pointer-events: none; background: radial-gradient(circle at 37% 28%, rgba(148,205,239,.055), transparent 36%), linear-gradient(142deg, rgba(121,182,222,.026), transparent 48%, rgba(93,158,200,.045)); clip-path: polygon(50% 0, 82% 12%, 100% 42%, 93% 76%, 63% 100%, 29% 94%, 0 64%, 7% 25%); opacity: .82; }
      .kassel-hud-arc-track { position: absolute; box-sizing: border-box; border-radius: 50% !important; pointer-events: none; -webkit-mask-image: radial-gradient(circle, transparent 0 95.2%, #000 95.55% 98.2%, transparent 98.55%); mask-image: radial-gradient(circle, transparent 0 95.2%, #000 95.55% 98.2%, transparent 98.55%); }
      .kassel-hud-arc-track--outer { inset: -20px; background: conic-gradient(from -48deg, transparent 0 13deg, rgba(184,226,248,.66) 13.2deg 26deg, transparent 26.5deg 58deg, rgba(111,184,229,.42) 58.2deg 73deg, transparent 73.5deg 151deg, rgba(182,222,244,.54) 151.2deg 172deg, transparent 172.5deg 235deg, rgba(105,174,216,.36) 235.2deg 250deg, transparent 250.5deg 322deg, rgba(187,226,247,.56) 322.2deg 342deg, transparent 342.5deg 360deg); filter: drop-shadow(0 0 5px rgba(110,190,238,.16)); }
      .kassel-hud-arc-track--inner { inset: 52px; background: conic-gradient(from 22deg, transparent 0 18deg, rgba(154,209,240,.48) 18.4deg 43deg, transparent 43.5deg 108deg, rgba(119,184,224,.30) 108.5deg 122deg, transparent 122.5deg 191deg, rgba(185,223,244,.42) 191.5deg 215deg, transparent 215.5deg 286deg, rgba(109,174,217,.32) 286.5deg 305deg, transparent 305.5deg 360deg); opacity: .84; }
      .kassel-hud-reference { position: absolute; inset: -7px; border-radius: 50% !important; pointer-events: none; opacity: .76; }
      .kassel-hud-reference::before, .kassel-hud-reference::after { content: ''; position: absolute; box-sizing: border-box; width: 86px; height: 18px; border-top: 1px solid rgba(170,216,241,.58); border-left: 1px solid rgba(170,216,241,.42); background: linear-gradient(90deg, rgba(156,211,240,.52) 0 3px, transparent 3px 13px, rgba(156,211,240,.28) 13px 15px, transparent 15px); }
      .kassel-hud-reference::before { top: 71px; left: 86px; transform: rotate(-20deg); }
      .kassel-hud-reference::after { right: 78px; bottom: 88px; transform: rotate(161deg) scaleX(-1); }
      /* 静态双区蒙版覆盖在旋转盘上：两块半区有独立冷钢密度，分界不会随表盘旋转。 */
      .kassel-hud-dual-mask { position: absolute; inset: 9px; border-radius: 50% !important; pointer-events: none; opacity: .9; background: conic-gradient(from -38deg, rgba(3,10,17,.045) 0 176deg, rgba(155,210,240,.11) 176deg 180deg, rgba(6,13,21,.19) 180deg 356deg, rgba(155,210,240,.11) 356deg 360deg); -webkit-mask-image: radial-gradient(circle, transparent 0 69.5%, #000 69.8% 98.4%, transparent 98.7%); mask-image: radial-gradient(circle, transparent 0 69.5%, #000 69.8% 98.4%, transparent 98.7%); }
      .kassel-hud-dual-mask::before, .kassel-hud-dual-mask::after { content: ''; position: absolute; left: calc(50% + 132px); top: 50%; width: 186px; height: 1px; transform-origin: left center; background: linear-gradient(90deg, rgba(187,226,247,.70), rgba(107,181,225,.22) 58%, transparent); box-shadow: 0 0 7px rgba(93,178,228,.24); }
      .kassel-hud-dual-mask::before { transform: rotate(-38deg); }
      .kassel-hud-dual-mask::after { transform: rotate(142deg); }
      .kassel-eva-telemetry .kassel-hud-ring--outer { inset: 4px; border: 1px solid rgba(169,213,243,.48); box-shadow: inset 0 0 0 18px rgba(100,161,203,.018), 0 0 52px rgba(58,132,185,.10); opacity: .92; animation: kassel-hud-orbit 94s linear infinite; }
      .kassel-eva-telemetry .kassel-hud-ring--outer::before { content: ''; position: absolute; inset: 15px; border-radius: 50% !important; border: 1px dashed rgba(143,194,229,.38); }
      .kassel-eva-telemetry .kassel-hud-ring--outer::after { content: ''; position: absolute; inset: -1px; border-radius: 50% !important; background: repeating-conic-gradient(from 9deg, rgba(195,229,249,.92) 0 .52deg, transparent .52deg 3.7deg); -webkit-mask-image: radial-gradient(circle, transparent 0 64%, #000 64.35% 65.5%, transparent 65.85%); mask-image: radial-gradient(circle, transparent 0 64%, #000 64.35% 65.5%, transparent 65.85%); opacity: .86; }
      .kassel-eva-telemetry .kassel-hud-ring--ticks { inset: 28px; border: 1px solid rgba(128,184,224,.20); background: repeating-conic-gradient(from -18deg, rgba(191,226,247,.88) 0 .32deg, transparent .32deg 2deg, rgba(114,177,219,.35) 2deg 2.18deg, transparent 2.18deg 4deg); -webkit-mask-image: radial-gradient(circle, transparent 0 72.5%, #000 72.8% 74.5%, transparent 74.8%); mask-image: radial-gradient(circle, transparent 0 72.5%, #000 72.8% 74.5%, transparent 74.8%); opacity: .72; animation: kassel-hud-orbit 128s linear infinite reverse; }
      .kassel-eva-telemetry .kassel-hud-ring--inner { inset: 80px; border: 1px solid rgba(139,195,232,.36); box-shadow: inset 0 0 0 23px rgba(79,133,173,.03), 0 0 46px rgba(56,121,172,.12); opacity: .94; animation: kassel-orbit-reverse 58s linear infinite; }
      .kassel-eva-telemetry .kassel-hud-ring--inner::before, .kassel-eva-telemetry .kassel-hud-ring--inner::after { content: ''; position: absolute; left: 50%; top: 50%; background: linear-gradient(90deg, transparent, rgba(178,223,248,.42), transparent); transform: translate(-50%, -50%); }
      .kassel-eva-telemetry .kassel-hud-ring--inner::before { width: 86%; height: 1px; }
      .kassel-eva-telemetry .kassel-hud-ring--inner::after { width: 1px; height: 86%; background: linear-gradient(180deg, transparent, rgba(178,223,248,.28), transparent); }
      .kassel-eva-telemetry .kassel-hud-ring--arc { inset: 25px; border: 1px solid transparent; border-top-color: rgba(205,235,252,.98); border-right-color: rgba(136,196,234,.48); border-bottom-color: rgba(121,182,221,.20); border-left-color: rgba(171,217,245,.64); opacity: .92; animation: kassel-hud-pulse 7.2s ease-in-out infinite; }
      .kassel-eva-telemetry .kassel-hud-ring--arc::before { content: ''; position: absolute; inset: 46px; border-radius: 50% !important; border: 1px solid transparent; border-top-color: rgba(163,215,244,.72); border-bottom-color: rgba(132,189,225,.38); transform: rotate(28deg); }
      .kassel-eva-telemetry .kassel-hud-ring--arc::after { content: ''; position: absolute; left: 50%; bottom: -22px; width: 426px; height: 52px; border-radius: 50% !important; border: 1px solid rgba(141,205,244,.48); box-shadow: 0 0 13px rgba(101,184,237,.32), inset 0 0 12px rgba(94,165,215,.12); transform: translateX(-50%) perspective(120px) rotateX(58deg); animation: kassel-ground-pulse 4.8s ease-in-out infinite; }
      /* 底部横向投影环脱离 HUD 本体，便于单独校准位置和大小。 */
      .kassel-eva-telemetry .kassel-hud-ring--arc::after { display: none; }
      .kassel-hud-ground-platform { --kassel-ground-x: 0px; --kassel-ground-y: 168px; --kassel-ground-scale: 1; position: fixed; z-index: 1; left: calc(50% + 587px); top: calc(50% + 217px); width: 426px; height: 52px; box-sizing: border-box; pointer-events: none; border-radius: 50% !important; border: 1px solid rgba(141,205,244,.48); box-shadow: 0 0 13px rgba(101,184,237,.32), inset 0 0 12px rgba(94,165,215,.12); transform: translate(-50%, -50%) translate(var(--kassel-ground-x), var(--kassel-ground-y)) perspective(120px) rotateX(58deg) scale(var(--kassel-ground-scale)); transform-origin: center; animation: kassel-ground-platform-pulse 4.8s ease-in-out infinite; transition: transform var(--ds-transition-duration-slow) var(--ds-ease-in-out); }
      /* 收起侧栏时，EVA 脚下投影环与背后 HUD 共用固定中心，不参与横向位移。 */
      /* 新对话 Hero 页只保留 EVA 本体；遥测圆盘、底环与四组读数仅用于实际工作会话。 */
      .pI_x6G_frame:has(.uV2eYG_root.uV2eYG_hero) .kassel-eva-telemetry,
      .pI_x6G_frame:has(.uV2eYG_root.uV2eYG_hero) .kassel-hud-ground-platform { display: none !important; }
      /* 四段独立弧和定位节点让圆形读数具有机械分区，而不是单一完整圆。 */
      .kassel-hud-sector { position: absolute; inset: 47px; box-sizing: border-box; border-radius: 50% !important; border: 2px solid transparent; pointer-events: none; }
      .kassel-hud-sector--a { border-top-color: rgba(214,239,252,.94); border-right-color: rgba(129,190,230,.46); transform: rotate(-30deg); }
      .kassel-hud-sector--b { inset: 62px; border-right-color: rgba(189,226,248,.72); border-bottom-color: rgba(100,165,209,.34); transform: rotate(65deg); }
      .kassel-hud-sector--c { inset: 107px; border-left-color: rgba(180,222,247,.62); border-top-color: rgba(91,160,207,.30); transform: rotate(142deg); }
      .kassel-hud-sector--d { inset: 132px; border-bottom-color: rgba(197,232,250,.66); border-right-color: rgba(110,176,218,.27); transform: rotate(210deg); }
      .kassel-hud-calibration { position: absolute; left: 50%; top: 50%; width: 502px; height: 502px; box-sizing: border-box; border-radius: 50% !important; border: 1px dotted rgba(133,190,227,.38); transform: translate(-50%, -50%); opacity: .78; }
      .kassel-hud-calibration::before, .kassel-hud-calibration::after { content: ''; position: absolute; background: rgba(143,204,240,.46); box-shadow: 0 0 7px rgba(108,190,238,.36); }
      .kassel-hud-calibration::before { width: 7px; height: 1px; left: -4px; top: 50%; box-shadow: 0 0 7px rgba(108,190,238,.36), 499px 0 0 rgba(143,204,240,.46); }
      .kassel-hud-calibration::after { width: 1px; height: 7px; left: 50%; top: -4px; box-shadow: 0 0 7px rgba(108,190,238,.36), 0 499px 0 rgba(143,204,240,.46); }
      .kassel-hud-marker { position: absolute; width: 6px; height: 6px; box-sizing: border-box; border: 1px solid rgba(197,233,251,.88); background: rgba(111,187,234,.25); box-shadow: 0 0 9px rgba(93,187,241,.44); }
      .kassel-hud-marker::before { content: ''; position: absolute; inset: 1px; border: 1px solid rgba(217,240,253,.52); transform: rotate(45deg); }
      .kassel-hud-marker::after { content: ''; position: absolute; width: 36px; height: 1px; background: linear-gradient(90deg, rgba(174,222,248,.72), transparent); transform-origin: left center; }
      .kassel-hud-marker--one { left: 100px; top: 204px; } .kassel-hud-marker--one::after { transform: rotate(18deg); }
      .kassel-hud-marker--two { right: 103px; top: 232px; } .kassel-hud-marker--two::after { right: 4px; transform: rotate(164deg); transform-origin: right center; }
      .kassel-hud-marker--three { left: 153px; bottom: 143px; } .kassel-hud-marker--three::after { transform: rotate(-38deg); }
      .kassel-hud-sweep { position: absolute; inset: 114px; border-radius: 50% !important; pointer-events: none; background: conic-gradient(from 214deg, transparent 0 294deg, rgba(111,186,229,.08) 306deg, transparent 325deg); -webkit-mask-image: radial-gradient(circle, transparent 0 73%, #000 74% 75%, transparent 76%); mask-image: radial-gradient(circle, transparent 0 73%, #000 74% 75%, transparent 76%); animation: kassel-hud-orbit 18s linear infinite; }
      /* 分层 HUD 素材替换旧 CSS 圆环：读数与 EVA 本体保留，九张透明层独立叠加。 */
      .kassel-hud-glass, .kassel-hud-arc-track, .kassel-hud-reference, .kassel-hud-ring, .kassel-hud-sector, .kassel-hud-calibration, .kassel-hud-marker, .kassel-hud-sweep, .kassel-hud-dual-mask { display: none !important; }
      .kassel-hud-asset-stack { position: absolute; left: 50%; top: 50%; width: 740px; height: 740px; margin: -370px 0 0 -370px; }
      .kassel-hud-asset-layer { position: absolute; inset: 0; transform: translate3d(0,0,0); transform-origin: 50% 50%; will-change: transform; backface-visibility: hidden; -webkit-backface-visibility: hidden; -webkit-mask-image: var(--kassel-hud-band, none); mask-image: var(--kassel-hud-band, none); }
      .kassel-hud-asset { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; user-select: none; filter: saturate(1.08) brightness(1.16) contrast(1.05) drop-shadow(0 0 6px rgba(123,196,244,.22)); }
      .kassel-hud-asset-layer--01 { --kassel-hud-band: radial-gradient(circle closest-side, transparent 0 56.4%, #000 56.7% 59.3%, transparent 59.6%); animation: kassel-hud-layer-ccw 118s linear infinite; } .kassel-hud-asset--01 { opacity: .76; }
      .kassel-hud-asset-layer--02 { --kassel-hud-band: radial-gradient(circle closest-side, transparent 0 59.3%, #000 59.6% 63.3%, transparent 63.6%); animation: kassel-hud-layer-cw 76s linear infinite; } .kassel-hud-asset--02 { opacity: .78; }
      .kassel-hud-asset-layer--03 { --kassel-hud-band: radial-gradient(circle closest-side, transparent 0 63.3%, #000 63.6% 68.3%, transparent 68.6%); animation: kassel-hud-layer-ccw 136s linear infinite; } .kassel-hud-asset--03 { opacity: .82; }
      .kassel-hud-asset-layer--04 { --kassel-hud-band: radial-gradient(circle closest-side, transparent 0 68.3%, #000 68.6% 74.3%, transparent 74.6%); animation: kassel-hud-layer-cw 146s linear infinite; } .kassel-hud-asset--04 { opacity: .88; }
      .kassel-hud-asset-layer--05 { --kassel-hud-band: radial-gradient(circle closest-side, transparent 0 74.3%, #000 74.6% 79.3%, transparent 79.6%); animation: kassel-hud-layer-ccw 98s linear infinite; } .kassel-hud-asset--05 { opacity: .74; }
      .kassel-hud-asset-layer--06 { --kassel-hud-band: radial-gradient(circle closest-side, transparent 0 79.3%, #000 79.6% 84.3%, transparent 84.6%); animation: kassel-hud-layer-cw 186s linear infinite; } .kassel-hud-asset--06 { opacity: .82; }
      .kassel-hud-asset-layer--07 { --kassel-hud-band: radial-gradient(circle closest-side, transparent 0 84.3%, #000 84.6% 89.3%, transparent 89.6%); animation: kassel-hud-layer-ccw 212s linear infinite; } .kassel-hud-asset--07 { opacity: .76; }
      .kassel-hud-asset-layer--08 { --kassel-hud-band: radial-gradient(circle closest-side, transparent 0 89.3%, #000 89.6% 94%, transparent 94.3%); animation: kassel-hud-layer-cw 172s linear infinite, kassel-hud-layer-glow 5.4s ease-in-out infinite; } .kassel-hud-asset--08 { opacity: .50; mix-blend-mode: screen; }
      .kassel-hud-asset-layer--09 { } .kassel-hud-asset--09 { opacity: .88; }
      /* 读数放在主圆环之外：保留一段引线，避免文字、数值与心电图压住刻度。 */
      .kassel-hud-readout { position: absolute; color: rgba(178,215,240,.74); font-family: "Cascadia Mono",Consolas,monospace; font-size: 10px; line-height: 1.5; letter-spacing: .08em; text-shadow: 0 0 12px rgba(109,180,228,.28); white-space: nowrap; }
      .kassel-hud-readout b { display: block; color: #77bce9; font-size: 13px; font-weight: 500; letter-spacing: .03em; animation: kassel-hud-readout-breathe 3.8s ease-in-out infinite; }
      .kassel-hud-readout--idle b { animation: kassel-hud-idle-scan 1.3s ease-in-out infinite; }
      .kassel-hud-readout::after { content: ''; position: absolute; top: 50%; width: 32px; height: 1px; opacity: .72; background: linear-gradient(90deg, rgba(145,206,241,.08), rgba(145,206,241,.72)); box-shadow: 0 0 7px rgba(96,179,231,.28); }
      .kassel-hud-readout--sync { top: 100px; left: -76px; }
      .kassel-hud-readout--sync::after, .kassel-hud-readout--core::after { left: calc(100% + 13px); }
      .kassel-hud-readout--vital { top: 100px; right: -76px; text-align: right; }
      .kassel-hud-readout--vital::after, .kassel-hud-readout--stable::after { right: calc(100% + 13px); transform: scaleX(-1); }
      .kassel-hud-heartbeat { display: block; width: 82px; height: 17px; margin: 2px 0 0 auto; overflow: visible; }
      .kassel-hud-heartbeat path { fill: none; stroke: #83c7ee; stroke-width: 1.35; stroke-linecap: square; stroke-linejoin: miter; stroke-dasharray: 100; stroke-dashoffset: 58; filter: drop-shadow(0 0 3px rgba(103,191,239,.62)); animation: kassel-heartbeat-line 2.8s ease-in-out infinite; }
      .kassel-hud-readout--core { bottom: 104px; left: -76px; }
      .kassel-hud-readout--stable { bottom: 104px; right: -76px; text-align: right; }
      .kassel-hud-readout--sync b { animation-delay: 0s; }
      .kassel-hud-readout--vital b { animation-delay: -.95s; }
      .kassel-hud-readout--core b { animation-delay: -1.9s; }
      .kassel-hud-readout--stable b { animation-delay: -2.85s; }
      .eva-hero-pet::before, .eva-hero-pet::after { display: none; }
      .eva-hero-pet > video, .eva-hero-pet > img { position: relative; z-index: 1; filter: drop-shadow(0 14px 22px rgba(3,8,14,.58)) drop-shadow(0 0 16px rgba(115,174,214,.08)); }
      /* 主区低频数据流：只在背景层平缓移动，形成运行中的系统感而不会穿透文字。 */
      .wSkVaW_root { position: relative; overflow: hidden; }
      .wSkVaW_root::before { content: '01001001  //  ARCHIVE-LINK  //  EVA-01  //  SESSION STABLE  //  MEMORY INTEGRITY 98.7%  //  01001001'; position: absolute; z-index: 0; top: 132px; left: 39%; width: 64%; color: rgba(130,182,220,.105); font-family: "Cascadia Mono",Consolas,monospace; font-size: 9px; letter-spacing: .18em; white-space: nowrap; pointer-events: none; animation: kassel-signal-drift 25s linear infinite; }
      .wSkVaW_root::after { content: ''; position: absolute; z-index: 0; top: 52%; right: 2%; width: 38%; height: 1px; pointer-events: none; background: linear-gradient(90deg, transparent, rgba(119,183,225,.28) 18%, rgba(178,222,246,.56) 49%, rgba(119,183,225,.18) 72%, transparent); box-shadow: 0 -42px 0 rgba(110,165,202,.042), 0 42px 0 rgba(110,165,202,.035); opacity: .7; animation: kassel-scanline 11s ease-in-out infinite; }
      .wSkVaW_root > * { position: relative; z-index: 1; }
      body[data-ds-dark-theme] textarea {
        color: #e7ebef !important;
        caret-color: #91aec7 !important;
        border: none !important;
        border-radius: 0 !important;
        background: transparent !important;
        box-shadow: none !important;
        outline: none !important;
      }
      body[data-ds-dark-theme] textarea::placeholder {
        color: transparent !important;
        opacity: 0 !important;
      }
      body[data-ds-dark-theme] textarea:focus {
        border: none !important;
        box-shadow: none !important;
        outline: none !important;
      }
      @keyframes kassel-breathe {
        0% { opacity: 0.040; }
        100% { opacity: 0.065; }
      }
      @keyframes kassel-orbit { to { transform: translate(-50%, -50%) rotate(360deg); } }
      @keyframes kassel-hud-orbit { to { transform: rotate(360deg); } }
      @keyframes kassel-orbit-reverse { to { transform: rotate(-360deg); } }
      @keyframes kassel-hud-pulse { 0%, 100% { opacity: .36; transform: scale(.985); } 48% { opacity: .93; transform: scale(1.012); } }
      @keyframes kassel-ground-pulse { 0%, 100% { opacity: .42; transform: translateX(-50%) perspective(120px) rotateX(58deg) scaleX(.90); } 50% { opacity: 1; transform: translateX(-50%) perspective(120px) rotateX(58deg) scaleX(1.04); } }
      @keyframes kassel-ground-platform-pulse { 0%, 100% { opacity: .48; filter: brightness(.82); } 50% { opacity: 1; filter: brightness(1.28); } }
      @keyframes kassel-signal-wave { from { background-position: 420px 0, 210px 0; } to { background-position: 0 0, -210px 0; } }
      @keyframes kassel-data-stream { from { background-position: 100% 0; } to { background-position: 0 0; } }
      @keyframes kassel-signal-drift { from { transform: translateX(0); opacity: .04; } 12% { opacity: .13; } 88% { opacity: .13; } to { transform: translateX(-280px); opacity: .04; } }
      @keyframes kassel-scanline { 0%, 100% { opacity: .14; transform: scaleX(.82); } 50% { opacity: .82; transform: scaleX(1); } }
      @keyframes kassel-heartbeat-line { 0%, 100% { opacity: .38; stroke-dashoffset: 58; } 48% { opacity: 1; stroke-dashoffset: 0; } }
      @keyframes kassel-hud-idle-scan { 0%, 100% { opacity: .44; filter: brightness(.78); } 48% { opacity: 1; filter: brightness(1.34); } }
      @keyframes kassel-hud-readout-breathe { 0%, 100% { opacity: .58; filter: brightness(.82); } 50% { opacity: 1; filter: brightness(1.22); } }
      @keyframes kassel-hud-layer-cw { from { transform: translate3d(0,0,0) rotate(0deg); } to { transform: translate3d(0,0,0) rotate(360deg); } }
      @keyframes kassel-hud-layer-ccw { from { transform: translate3d(0,0,0) rotate(0deg); } to { transform: translate3d(0,0,0) rotate(-360deg); } }
      @keyframes kassel-hud-layer-glow { 0%,100% { opacity: .34; filter: saturate(.82) brightness(.78); } 50% { opacity: .62; filter: saturate(1) brightness(1.12); } }
      @media (prefers-reduced-motion: reduce) { .kassel-watermark-shift::after, .kassel-eva-telemetry *, .kassel-hud-ground-platform, .uV2eYG_card::after, .wSkVaW_root::before, .wSkVaW_root::after { animation: none !important; } }
    `;

    function TelemetryReadouts() {
      function shortenMetric(value, limit) {
        var compact = String(value || '').replace(/\s+/g, ' ').trim();
        return compact.length <= limit ? compact : compact.slice(0, Math.max(0, limit - 1)) + '…';
      }

      function compactThroughput(value) {
        var match = String(value).match(/(\d+(?:\.\d+)?\s*(?:tokens?\/s|tok\/s|t\/s|每秒))/i);
        return shortenMetric(match ? match[1].replace(/\s*(?:tokens?|tok(?:ens)?)\/s/i, 'T/S').replace(/\s+/g, '') : value, 13);
      }

      function compactActivity(value) {
        var figures = String(value).match(/\d+/g);
        if (figures && figures.length >= 2) return shortenMetric('T' + figures[0] + '/S' + figures[1], 18);
        return shortenMetric(value, 18);
      }

      function compactTokenUsage(value) {
        var figures = String(value).match(/\d+(?:\.\d+)?\s*[KMGkmg]?/g);
        if (figures && figures.length >= 2) return shortenMetric('I' + figures[0].replace(/\s+/g, '') + '/O' + figures[1].replace(/\s+/g, ''), 13);
        return shortenMetric(value, 13);
      }

      function readComposerMetrics() {
        if (typeof document === 'undefined') return null;
        var statsLine = document.querySelector('.FJxK0a_root');
        if (statsLine === null) return null;
        var groups = Array.prototype.filter.call(statsLine.children, function (node) {
          return !node.classList.contains('FJxK0a_sep') && node.textContent.trim() !== '';
        }).map(function (node) { return node.textContent.trim(); });
        if (groups.length === 0) return null;
        var throughput = groups.find(function (group) { return /(?:\/s|每秒|tokens?\s*per\s*second)/i.test(group); });
        var tokenUsage = groups.find(function (group) { return /(?:输入|输出|input|output|tokens?)/i.test(group) && group !== throughput; });
        return {
          activity: compactActivity(groups[0]),
          throughput: throughput ? compactThroughput(throughput) : null,
          tokenUsage: tokenUsage ? compactTokenUsage(tokenUsage) : null
        };
      }

      var telemetryState = React.useState(readComposerMetrics);
      var telemetry = telemetryState[0];
      var setTelemetry = telemetryState[1];
      var idleState = React.useState(0);
      var idlePhase = idleState[0];
      var setIdlePhase = idleState[1];
      React.useEffect(function () {
        var timer = window.setInterval(function () {
          setTelemetry(readComposerMetrics());
          setIdlePhase(function (phase) { return (phase + 1) % 6; });
        }, 1300);
        return function () { window.clearInterval(timer); };
      }, []);
      var idleValue = function (prefix, offset) {
        return prefix + '-' + String((idlePhase + offset) % 6 + 1).padStart(2, '0');
      };
      var activity = telemetry && telemetry.activity ? telemetry.activity : idleValue('SCAN', 0);
      var throughput = telemetry && telemetry.throughput ? telemetry.throughput : idleValue('IDLE', 2);
      var tokenUsage = telemetry && telemetry.tokenUsage ? telemetry.tokenUsage : idleValue('LINK', 4);

      return React.createElement(React.Fragment, null,
        React.createElement('div', { className: 'kassel-hud-readout kassel-hud-readout--sync' + (telemetry && telemetry.activity ? '' : ' kassel-hud-readout--idle') }, 'SESSION ACTIVITY', React.createElement('b', null, activity)),
        React.createElement('div', { className: 'kassel-hud-readout kassel-hud-readout--vital' + (telemetry && telemetry.throughput ? '' : ' kassel-hud-readout--idle') }, 'OUTPUT RATE',
          React.createElement('b', null, throughput),
          React.createElement('span', { className: 'kassel-hud-heartbeat', 'aria-label': '输出速率信号' },
            React.createElement('svg', { viewBox: '0 0 82 17', width: '82', height: '17', 'aria-hidden': 'true' },
              React.createElement('path', { d: 'M1 10 H17 L21 10 L25 3 L29 15 L34 7 L39 10 H54 L58 5 L62 13 L66 10 H81' })
            )
          )
        ),
        React.createElement('div', { className: 'kassel-hud-readout kassel-hud-readout--core' }, 'CORE ID', React.createElement('b', null, 'EVA')),
        React.createElement('div', { className: 'kassel-hud-readout kassel-hud-readout--stable' + (telemetry && telemetry.tokenUsage ? '' : ' kassel-hud-readout--idle') }, 'TOKEN USAGE', React.createElement('b', null, tokenUsage))
      );
    }

    function apply(ctx) {
      // 强制进入暗色模式：官方 token 层以 body[data-ds-dark-theme] 切换暗色变量。
      // 布局插件（dsh-client-ui-layout）按 theme preference 的 active.colorScheme
      // 管理该属性：preference 持久化为内置 'dark' 后，layout 会主动设置该属性，
      // 属性稳定存在，官方暗色 token 与卡塞尔覆盖层同时生效。
      if (typeof document !== 'undefined') document.body.setAttribute('data-ds-dark-theme', '');

      var theme = ctx.get('theme');
      if (theme === undefined) return;

      // 主题偏好持久化为内置 'dark'（isThemePreference 才会写入 host 设置），
      // 刷新后 adopt 出 dark → layout 设置 data-ds-dark-theme → 暗色稳定。
      // kassel 配色由下方 CSS 变量层提供（官方 register 的 overrides 需要
      // {light,dark} 对，裸字符串会让 token 层无效，故不走 register）。
      try {
        theme.setTheme('dark');
      } catch (err) {
        console.log('kassel theme switch deferred: ' + err.message);
      }

      // 手动注入样式（持久 client 插件无 styles builtin）
      var tagId = '@local/kassel-theme/css';
      if (typeof document !== 'undefined' && document.querySelector('style[data-plugin-css=' + JSON.stringify(tagId) + ']') === null) {
        var tag = document.createElement('style');
        tag.dataset.plugin = '@local/kassel-theme';
        tag.dataset.pluginCss = tagId;
        tag.textContent = CSS;
        document.head.appendChild(tag);
      }
      ctx.effect(function () {
        return function () {
          var el = document.querySelector('style[data-plugin-css=' + JSON.stringify(tagId) + ']');
          if (el && el.parentNode) el.parentNode.removeChild(el);
        };
      });

      var slots = ctx.get('slots');
      if (slots === undefined) return;

      // 直接替换官方侧栏品牌按钮的内部内容；不再使用覆盖原品牌的矩形图层。
      function replaceCollapsedRailLogo() {
        if (typeof document === 'undefined') return;
        var fish = document.querySelector('svg.hHd-Xa_railFish');
        if (!fish || fish.dataset.kasselRailLogo === 'true') return;
        var ns = 'http://www.w3.org/2000/svg';
        var image = document.createElementNS(ns, 'image');
        image.setAttribute('href', '/api/kassel/tree.png');
        image.setAttribute('x', '0');
        image.setAttribute('y', '0');
        image.setAttribute('width', '32');
        image.setAttribute('height', '32');
        fish.replaceChildren(image);
        fish.setAttribute('viewBox', '0 0 32 32');
        fish.setAttribute('width', '28');
        fish.setAttribute('height', '28');
        fish.dataset.kasselRailLogo = 'true';
        fish.style.cssText = 'display:block;width:28px;height:28px;filter:saturate(.9) brightness(1.1);opacity:.95;user-select:none;';
      }
      function replaceSidebarBrand() {
        if (typeof document === 'undefined') return;
        replaceCollapsedRailLogo();
        var brand = document.querySelector('button.hHd-Xa_brand');
        if (!brand) return;
        var icon = brand.querySelector('svg');
        if (!icon) return;
        brand.style.justifyContent = 'center';
        brand.style.gap = '12px';
        if (icon.dataset.kasselBrandIcon !== 'true') {
          var ns = 'http://www.w3.org/2000/svg';
          var image = document.createElementNS(ns, 'image');
          image.setAttribute('href', '/api/kassel/tree.png');
          image.setAttribute('x', '0');
          image.setAttribute('y', '0');
          image.setAttribute('width', '42');
          image.setAttribute('height', '42');
          icon.replaceChildren(image);
          icon.setAttribute('viewBox', '0 0 42 42');
          icon.setAttribute('width', '42');
          icon.setAttribute('height', '42');
          icon.dataset.kasselBrandIcon = 'true';
          icon.style.cssText = 'display:block;flex:none;width:42px;height:42px;filter:saturate(.9) brightness(1.1);opacity:.95;user-select:none;';
        }
        if (brand.querySelector('[data-kassel-brand-label]')) return;
        var label = document.createElement('span');
        label.dataset.kasselBrandLabel = 'true';
        label.style.cssText = 'display:flex;box-sizing:border-box;min-width:0;height:42px;flex-direction:column;align-items:center;justify-content:center;gap:1px;white-space:nowrap;text-align:center;';
        var title = document.createElement('span');
        title.textContent = '卡塞尔执行终端';
        title.style.cssText = 'color:#f2f6fb;font-family:"Cascadia Mono",Consolas,"Microsoft YaHei",monospace;font-size:16px;font-weight:600;letter-spacing:2px;line-height:1.15;text-shadow:0 0 10px rgba(120,149,178,.35);';
        var subtitle = document.createElement('span');
        subtitle.textContent = 'CASSELL EXECUTION TERMINAL';
        subtitle.style.cssText = 'color:#b0bcc9;font-family:monospace;font-size:9.5px;letter-spacing:.09em;line-height:1.15;opacity:.55;';
        label.appendChild(title);
        label.appendChild(subtitle);
        brand.appendChild(label);
      }
      if (typeof document !== 'undefined') {
        replaceSidebarBrand();
        var brandObserver = new MutationObserver(replaceSidebarBrand);
        brandObserver.observe(document.body, { childList: true, subtree: true });
        ctx.effect(function () { return function () { brandObserver.disconnect(); }; });
      }

      slots.inject('shell.overlay', function () {
        return slots.register(
          { name: 'shell.overlay', id: 'kassel-watermark' },
          function () {
            // EVA uses zIndex 2. Keep the world tree one layer below it, as a
            // restrained backdrop rather than an element competing with the pet.
            return React.createElement('div', { style: { position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none', overflow: 'hidden' } },
              React.createElement('div', { className: 'kassel-watermark-shift', style: { position: 'absolute', left: 'calc(50% + 129px)', top: 'calc(50% - 22px)' } },
                React.createElement('div', { style: { transform: 'translate(-50%, -50%)', animation: 'kassel-breathe 16s ease-in-out infinite alternate' } },
                  React.createElement('img', { src: '/api/kassel/tree.png', alt: '', style: { height: '43vh', width: 'auto', mixBlendMode: 'screen', pointerEvents: 'none', userSelect: 'none' } })
                )
              ),
              // 生命体遥测层：刻度、读数和状态线与 EVA 立绘同层级关系，保持纯展示且不接管任何输入。
              React.createElement('div', { className: 'kassel-eva-telemetry', 'aria-hidden': 'true' },
                React.createElement('div', { className: 'kassel-hud-asset-stack' },
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--01' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--01', src: '/api/kassel/hud-layer-01.png', alt: '' })),
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--02' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--02', src: '/api/kassel/hud-layer-02.png', alt: '' })),
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--03' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--03', src: '/api/kassel/hud-layer-03.png', alt: '' })),
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--04' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--04', src: '/api/kassel/hud-layer-04.png', alt: '' })),
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--05' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--05', src: '/api/kassel/hud-layer-05.png', alt: '' })),
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--06' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--06', src: '/api/kassel/hud-layer-06.png', alt: '' })),
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--07' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--07', src: '/api/kassel/hud-layer-07.png', alt: '' })),
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--08' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--08', src: '/api/kassel/hud-layer-08.png', alt: '' })),
                  React.createElement('div', { className: 'kassel-hud-asset-layer kassel-hud-asset-layer--09' }, React.createElement('img', { className: 'kassel-hud-asset kassel-hud-asset--09', src: '/api/kassel/hud-layer-09.png', alt: '' }))
                ),
                React.createElement('div', { className: 'kassel-hud-glass' }),
                React.createElement('div', { className: 'kassel-hud-arc-track kassel-hud-arc-track--outer' }),
                React.createElement('div', { className: 'kassel-hud-arc-track kassel-hud-arc-track--inner' }),
                React.createElement('div', { className: 'kassel-hud-reference' }),
                React.createElement('div', { className: 'kassel-hud-ring kassel-hud-ring--outer' }),
                React.createElement('div', { className: 'kassel-hud-ring kassel-hud-ring--ticks' }),
                React.createElement('div', { className: 'kassel-hud-ring kassel-hud-ring--inner' }),
                React.createElement('div', { className: 'kassel-hud-ring kassel-hud-ring--arc' }),
                React.createElement('div', { className: 'kassel-hud-sector kassel-hud-sector--a' }),
                React.createElement('div', { className: 'kassel-hud-sector kassel-hud-sector--b' }),
                React.createElement('div', { className: 'kassel-hud-sector kassel-hud-sector--c' }),
                React.createElement('div', { className: 'kassel-hud-sector kassel-hud-sector--d' }),
                React.createElement('div', { className: 'kassel-hud-calibration' }),
                React.createElement('div', { className: 'kassel-hud-marker kassel-hud-marker--one' }),
                React.createElement('div', { className: 'kassel-hud-marker kassel-hud-marker--two' }),
                React.createElement('div', { className: 'kassel-hud-marker kassel-hud-marker--three' }),
                React.createElement('div', { className: 'kassel-hud-sweep' }),
                React.createElement('div', { className: 'kassel-hud-dual-mask' }),
                React.createElement(TelemetryReadouts)
              ),
              React.createElement('div', { className: 'kassel-hud-ground-platform', 'aria-hidden': 'true' }),
            );
          }
        );
      });

    }

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  }
});
