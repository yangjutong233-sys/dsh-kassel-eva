/**
 * @local/eva-pet — Client bundle（持久化版）
 * EVA 桌宠 + hero 欢迎语 + 品牌隐藏（含防误伤）。
 */
window.__ModuleLoader__.load({
  id: "@local/eva-pet",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    var React = require("react");

    var inject = ["slots", "modelDirectories"];

    function apply(ctx) {
      var slots = ctx.get('slots');
      if (slots === undefined) return;

      var brandRect = null;
      var rectSubs = new Set();
      function setBrandRect(r) { brandRect = r; for (var _a = rectSubs.values(), it = void 0; !(it = _a.next()).done;) { var f = it.value; try { f(r); } catch (e) {} } }
      function subscribeRect(f) { rectSubs.add(f); return function () { rectSubs.delete(f); }; }

      // 隐藏 hero 界面的 DS logo 与 slogan（防误伤：仅中央区域）
      function hideHeroBrand() {
        try {
          if (typeof document === 'undefined' || typeof window === 'undefined') return;
          var vh = window.innerHeight || 800;
          var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            var node = walker.currentNode;
            var t = (node.textContent || '').trim();
            if (t.indexOf('探索未至之境') !== -1 || t.indexOf('预览版') !== -1) {
              var el = node.parentElement;
              var target = null;
              for (var i = 0; el && i < 5; i++) {
                if (el.querySelector('svg, img')) { target = el; break; }
                el = el.parentElement;
              }
              var victim = target || node.parentElement;
              if (!victim) break;
              var r = victim.getBoundingClientRect();
              if (r && r.width > 0 && r.height > 0 && r.top > vh * 0.15 && r.top < vh * 0.75) {
                setBrandRect({ top: r.top, left: r.left, width: r.width, height: r.height });
                victim.style.display = 'none';
              }
              break;
            }
          }
        } catch (e) {}
      }

      function useHeroVisible() {
        var state = React.useState(false);
        var visible = state[0];
        var setVisible = state[1];
        React.useEffect(function () {
          if (typeof document === 'undefined' || typeof window === 'undefined') return;
          function check() {
            var found = false;
            try {
              var vh = window.innerHeight || 800;
              var heroDraftDetected = false;
              var heroDraftTooLong = false;
              var textareas = document.querySelectorAll('textarea');
              for (var i = 0; i < textareas.length; i++) {
                var ta = textareas[i];
                var style = window.getComputedStyle(ta);
                var r = ta.getBoundingClientRect();
                var heroComposer = ta.closest && ta.closest('.uV2eYG_root.uV2eYG_hero');
                // 新对话草稿在自动换行时会改变输入框几何位置，不能再让几何判据
                // 提前把 EVA 切成工作会话动作。只有草稿超过 139 个字符才离开 Hero 状态。
                if (heroComposer) {
                  heroDraftDetected = true;
                  var draftLength = Array.from(ta.value || '').length;
                  heroDraftTooLong = draftLength > 139;
                  break;
                }
                // hero（新对话欢迎页）判据：输入框居中于屏幕 —— 顶部在北半区且未贴底。
                // 不再以「内容为空」为条件：新对话里输入内容仍是欢迎页，坐姿应保持；
                // 只有发送进入会话页才切换站姿。会话页输入框固定在底部（贴底，r.bottom
                // 接近 vh），即使粘长文本长高、顶部上移进中央区，其底部仍贴近视口底部，
                // 用 bottom 上限即可排除，不回退 2026-08-18 的误判修复。
                if (style.display !== 'none' && style.visibility !== 'hidden' &&
                    r.width > 0 && r.height > 0 &&
                    r.top > vh * 0.15 && r.top < vh * 0.75 && r.bottom < vh * 0.86) {
                  found = true;
                  break;
                }
              }
              if (heroDraftDetected) found = !heroDraftTooLong;
            } catch (e) {}
            if (found) hideHeroBrand();
            setVisible(found);
          }
          check();
          var mo = null;
          var frame = null;
          function scheduleCheck() {
            if (frame !== null) return;
            frame = window.requestAnimationFrame(function () {
              frame = null;
              check();
            });
          }
          try {
            mo = new MutationObserver(scheduleCheck);
            mo.observe(document.body, {
              childList: true,
              subtree: true,
              attributes: true,
              attributeFilter: ['class', 'style', 'hidden', 'aria-hidden'],
            });
          } catch (e) {}
          window.addEventListener('resize', scheduleCheck);
          window.addEventListener('focus', scheduleCheck);
          document.addEventListener('input', scheduleCheck, true);
          var iv = window.setInterval(check, 800);
          return function () {
            if (mo) mo.disconnect();
            if (frame !== null) window.cancelAnimationFrame(frame);
            window.removeEventListener('resize', scheduleCheck);
            window.removeEventListener('focus', scheduleCheck);
            document.removeEventListener('input', scheduleCheck, true);
            window.clearInterval(iv);
          };
        }, []);
        return visible;
      }

      function useSeamlessLoop() {
        var videoRef = React.useRef(null);
        var frameRequest = React.useRef(null);
        var cancelFrame = React.useCallback(function (video) {
          if (frameRequest.current !== null && video && typeof video.cancelVideoFrameCallback === 'function') {
            try { video.cancelVideoFrameCallback(frameRequest.current); } catch (e) {}
          }
          frameRequest.current = null;
        }, []);
        var restart = React.useCallback(function (video) {
          if (!video) return;
          video.currentTime = 0.01;
          try {
            var play = video.play();
            if (play && typeof play.catch === 'function') play.catch(function () {});
          } catch (e) {}
        }, []);
        var startFrameLoop = React.useCallback(function (video) {
          cancelFrame(video);
          if (!video || typeof video.requestVideoFrameCallback !== 'function') return;
          function watchFrame() {
            if (videoRef.current !== video) return;
            if (video.duration && video.currentTime >= Math.max(0, video.duration - 0.067)) restart(video);
            frameRequest.current = video.requestVideoFrameCallback(watchFrame);
          }
          frameRequest.current = video.requestVideoFrameCallback(watchFrame);
        }, [cancelFrame, restart]);
        React.useEffect(function () { return function () { cancelFrame(videoRef.current); }; }, [cancelFrame]);
        var setVideo = React.useCallback(function (video) {
          if (video === videoRef.current) return;
          cancelFrame(videoRef.current);
          videoRef.current = video;
        }, [cancelFrame]);
        var onLoadedMetadata = React.useCallback(function (e) { startFrameLoop(e.currentTarget); }, [startFrameLoop]);
        var onTimeUpdate = React.useCallback(function (e) {
          var video = e.currentTarget;
          if (typeof video.requestVideoFrameCallback !== 'function' && video.duration && video.currentTime > video.duration - 0.35) {
            restart(video);
          }
        }, [restart]);
        var onEnded = React.useCallback(function (e) { restart(e.currentTarget); }, [restart]);
        return { setVideo: setVideo, onLoadedMetadata: onLoadedMetadata, onTimeUpdate: onTimeUpdate, onEnded: onEnded };
      }

      function useReducedMotion() {
        var state = React.useState(
          typeof window !== 'undefined' && typeof window.matchMedia === 'function'
            ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
            : false
        );
        var reduced = state[0];
        var setReduced = state[1];
        React.useEffect(function () {
          if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
          var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
          var onChange = function (e) { setReduced(e.matches); };
          mq.addEventListener('change', onChange);
          return function () { mq.removeEventListener('change', onChange); };
        }, []);
        return reduced;
      }

      slots.inject('shell.overlay', function () {
        return slots.register(
          { name: 'shell.overlay', id: 'eva-desktop-pet' },
          function () {
            var hero = useHeroVisible();
            var reduced = useReducedMotion();
            var videoLoop = useSeamlessLoop();
            var wrapStyle = {
              position: 'fixed',
              top: '103px',
              left: '1184px',
              zIndex: 2,
              pointerEvents: 'none',
              display: 'flex',
              justifyContent: 'center',
              visibility: hero ? 'visible' : 'hidden',
            };
            var media = {
              height: '600px',
              width: 'auto',
              objectFit: 'contain',
              pointerEvents: 'none',
              userSelect: 'none',
            };
            var mediaEl = reduced
              ? React.createElement('img', { src: '/api/eva-pet/poster.png', alt: '', style: media })
              : React.createElement('video', {
                  src: '/api/eva-pet/eva.webm',
                  autoPlay: true,
                  muted: true,
                  loop: true,
                  playsInline: true,
                  preload: 'auto',
                  style: media,
                  ref: videoLoop.setVideo,
                  onLoadedMetadata: videoLoop.onLoadedMetadata,
                  onTimeUpdate: videoLoop.onTimeUpdate,
                  onEnded: videoLoop.onEnded,
                });
            return React.createElement('div', { className: 'eva-hero-pet', style: wrapStyle }, mediaEl);
          }
        );
      });

      // ── EVA 动画控制：共享状态（侧边栏图标开关 + 手动 override + per-state 位置/大小）──
      var animState = {
        configs: {
          idle: { top: 73, left: 1274, height: 860 },
          thinking: { top: 78, left: 1243, height: 835 },
          working: { top: 63, left: 1250, height: 876 },
          reporting: { top: 69, left: 1271, height: 860 },
          war: { top: 63, left: 1250, height: 876 },
        },
        panelOpen: false,
        override: null,
        subs: new Set(),
      };
      try {
        var _sv = window.localStorage.getItem('eva-anim-config');
        if (_sv) { var _pv = JSON.parse(_sv); if (_pv && _pv.idle) animState.configs = _pv; }
      } catch (e) {}
      function animPersist() { try { window.localStorage.setItem('eva-anim-config', JSON.stringify(animState.configs)); } catch (e) {} }
      function animEmit() { for (var _it = animState.subs.values(), _f = void 0; !(_f = _it.next()).done;) { try { _f.value(); } catch (e) {} } }
      function animSetConfig(key, patch) {
        animState.configs = Object.assign({}, animState.configs, (function () { var o = {}; o[key] = Object.assign({}, animState.configs[key], patch); return o; })());
        animPersist();
        animEmit();
      }
      function animSetOverride(s) { animState.override = s; animEmit(); }
      // ── 强度滑块（滑动变阻器）：手动状态下，滑块值映射到桌宠状态 ──
      // 100(MAX) → 战争形态(war) 手动 override；非 100 → 恢复自动(null)。
      // 通过 localStorage 持久化；仅供手动调节，不触碰模型推理档位。
      var INTENSITY_KEY = 'eva-intensity';
      if (animState.intensity === undefined) {
        animState.intensity = 0;
        try { var _iv = window.localStorage.getItem(INTENSITY_KEY); if (_iv !== null) animState.intensity = Math.max(0, Math.min(100, Number(_iv) || 0)); } catch (e) {}
      }
      function animSetIntensity(v) {
        animState.intensity = Math.max(0, Math.min(100, Number(v) || 0));
        try { window.localStorage.setItem(INTENSITY_KEY, String(animState.intensity)); } catch (e) {}
        // 联动 override：MAX(100) → 战争形态；否则取消手动覆盖回到自动
        animState.override = animState.intensity >= 100 ? 'war' : null;
        animEmit();
      }
      function animTogglePanel(v) { animState.panelOpen = v === undefined ? !animState.panelOpen : v; if (!animState.panelOpen) animState.override = null; animEmit(); }
      function animSubscribe(f) { animState.subs.add(f); return function () { animState.subs.delete(f); }; }
      // 兼容 hook：订阅 animState 变化，触发组件重渲染（不依赖 useSyncExternalStore）
      function useAnim() {
        var tickArr = React.useState(0);
        var tick = tickArr[1];
        React.useEffect(function () {
          return animSubscribe(function () { tick(function (n) { return n + 1; }); });
        }, []);
        return { configs: animState.configs, panelOpen: animState.panelOpen, override: animState.override, intensity: animState.intensity };
      }

      // 侧边栏 EVA 控制入口：与微信入口同属固定插件区，排在动态插件入口之后。
      function evaFooterButtonStyle(active, wide) {
        var size = wide ? 26 : 36;
        return {
          width: size + 'px', height: size + 'px', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 ' + size + 'px', margin: wide ? '0 1px' : '0', padding: 0,
          background: active ? 'rgba(120,149,178,0.26)' : 'rgba(6,9,13,0.46)', border: active ? '1px solid rgba(165,192,217,0.76)' : '1px solid rgba(126,156,190,0.34)',
          color: active ? '#eef5ff' : '#90aac3', cursor: 'pointer', borderRadius: 0, lineHeight: 1,
        };
      }
      function EvaFooterIcon(props) {
        var size = props && props.wide ? '15' : '18';
        return React.createElement('svg', { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
          React.createElement('path', { d: 'M2 2.5h12v11H2zM2 5.3h12', stroke: 'currentColor', strokeWidth: '1.05', strokeLinejoin: 'miter' }),
          React.createElement('circle', { cx: '4.1', cy: '3.9', r: '.65', fill: 'currentColor' }),
          React.createElement('path', { d: 'M6.1 3.9h5.1', stroke: 'currentColor', strokeWidth: '.9', strokeLinecap: 'square' }),
          React.createElement('path', { d: 'M4.3 9.2C5.25 7.9 6.45 7.25 8 7.25s2.75.65 3.7 1.95C10.75 10.5 9.55 11.15 8 11.15S5.25 10.5 4.3 9.2Z', stroke: 'currentColor', strokeWidth: '1.05', strokeLinejoin: 'miter' }),
          React.createElement('circle', { cx: '8', cy: '9.2', r: '1.05', fill: 'currentColor' })
        );
      }
      slots.inject('sidebar.footer.action', function () {
        return slots.register(
          { name: 'sidebar.footer.action', id: 'eva-anim-button', order: 101 },
          function (props) {
            var st = useAnim();
            var open = st.panelOpen;
            var wide = !!(props && props.wide);
            return React.createElement('button', {
              className: 'kassel-plugin-control',
              'data-tip': 'EVA 动画控制：调整桌宠状态与位置',
              style: evaFooterButtonStyle(open, wide),
              onClick: function () { animTogglePanel(); },
              title: 'EVA 动画控制',
              'aria-label': 'EVA 动画控制',
            }, React.createElement(EvaFooterIcon, { wide: wide }));
          }
        );
      });

      // EVA 动画控制面板（点击图标展开）
      slots.inject('shell.overlay', function () {
        return slots.register(
          { name: 'shell.overlay', id: 'eva-anim-panel', order: 2 },
          function () {
            var hero2 = useHeroVisible();
            var st = useAnim();
            if (!st.panelOpen || hero2) return null;
            var cur = st.override || Object.keys(st.configs)[0];
            var cfg = st.configs[cur] || { top: 73, left: 1274, height: 860 };
            var states = [['idle', '待机'], ['thinking', '思考'], ['working', '工作'], ['reporting', '汇报'], ['war', '战争']];
            var fmt = { top: 73, left: 1274, height: 860 };
            function paramRow(label, key, step) {
              var val = cfg[key] === undefined ? fmt[key] : cfg[key];
              return React.createElement('span', { key: key, style: { display: 'inline-flex', alignItems: 'center', gap: '3px' } },
                React.createElement('span', { style: { color: '#5d6a78' } }, label),
                React.createElement('button', { style: pbtn, onClick: function () { animSetConfig(cur, (function () { var o = {}; o[key] = val - step; return o; })()); } }, '-'),
                React.createElement('input', {
                  type: 'number',
                  value: String(val),
                  onChange: function (e) { animSetConfig(cur, (function () { var o = {}; o[key] = Math.max(-600, Math.min(2000, Number(e.target.value) || 0)); return o; })()); },
                  style: { width: '56px', background: '#090d12', color: '#eef2f7', border: '1px solid rgba(126,156,190,0.35)', padding: '2px 4px', fontFamily: 'inherit', fontSize: '11px', textAlign: 'center' },
                }),
                React.createElement('button', { style: pbtn, onClick: function () { animSetConfig(cur, (function () { var o = {}; o[key] = val + step; return o; })()); } }, '+'));
            }
            var pstyle = {
              position: 'fixed', bottom: '10px', left: '10px', zIndex: 60,
              display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '8px', flexWrap: 'wrap',
              background: 'rgba(6,9,13,0.92)', border: '1px solid rgba(126,156,190,0.35)',
              padding: '8px 12px', fontFamily: 'monospace', fontSize: '11px', color: '#b0bcc9',
              pointerEvents: 'auto', userSelect: 'none', maxWidth: '94vw',
            };
            var pbtn = { background: 'transparent', border: '1px solid rgba(126,156,190,0.40)', color: '#b0bcc9', cursor: 'pointer', padding: '2px 7px', fontSize: '11px', fontFamily: 'inherit' };
            var pbtnActive = Object.assign({}, pbtn, { background: 'rgba(120,149,178,0.35)', color: '#eef2f7' });
            var els = [
              React.createElement('span', { key: 't', style: { color: '#eef2f7' } }, 'EVA动画'),
            ];
            for (var i = 0; i < states.length; i++) {
              els.push(React.createElement('button', { key: states[i][0], style: cur === states[i][0] ? pbtnActive : pbtn, onClick: (function (k) { return function () { animSetOverride(k); }; })(states[i][0]) }, states[i][1]));
            }
            els.push(paramRow('X', 'left', 10));
            els.push(paramRow('Y', 'top', 10));
            els.push(paramRow('H', 'height', 20));
            els.push(React.createElement('span', { key: 'hint', style: { color: '#5d6a78' } }, '按住视频拖动调位'));
            return React.createElement('div', { style: pstyle }, els);
          }
        );
      });

      // 工作待机状态：会话页右侧，四状态视频叠放；override 优先，其次轮询
      slots.inject('shell.overlay', function () {
        return slots.register(
          { name: 'shell.overlay', id: 'eva-idle-pet' },
          function () {
            var hero = useHeroVisible();
            var st = useAnim();
            var liveArr = React.useState('idle');
            var live = liveArr[0];
            var setLive = liveArr[1];
            var liveRef = React.useRef('idle');
            var holdRef = React.useRef(0);
            function applyLive(v) { liveRef.current = v; setLive(v); }
            React.useEffect(function () {
              var alive = true;
              function poll() {
                fetch('/api/eva-pet/status', { cache: 'no-store' })
                  .then(function (r) { return r.json(); })
                  .then(function (d) {
                    if (!alive || !d || typeof d.state !== 'string') return;
                    if (d.state === liveRef.current) return;
                    var now = Date.now();
                    if (now < holdRef.current) return;
                    applyLive(d.state);
                    holdRef.current = now + 3000;
                  })
                  .catch(function () {});
              }
              poll();
              var iv = window.setInterval(poll, 500);
              return function () { alive = false; window.clearInterval(iv); };
            }, []);
            var drag = React.useRef(null);
            function onDown(e) {
              if (e.button !== 0) return;
              var target = st.override || liveRef.current;
              if (!st.panelOpen) return;
              var cfg = st.configs[target] || { top: 73, left: 1274, height: 860 };
              e.preventDefault();
              drag.current = { target: target, sx: e.clientX, sy: e.clientY, top: cfg.top, left: cfg.left, active: false };
              window.addEventListener('mousemove', onMove);
              window.addEventListener('mouseup', onUp);
            }
            function onMove(e) {
              var d = drag.current;
              if (!d) return;
              if (!d.active && Math.abs(e.clientX - d.sx) < 6 && Math.abs(e.clientY - d.sy) < 6) return;
              d.active = true;
              animSetConfig(d.target, { top: Math.max(0, Math.round(d.top + (e.clientY - d.sy))), left: Math.max(0, Math.round(d.left + (e.clientX - d.sx))) });
            }
            function onUp() {
              var d = drag.current;
              if (!d) return;
              drag.current = null;
              window.removeEventListener('mousemove', onMove);
              window.removeEventListener('mouseup', onUp);
            }
            React.useEffect(function () {
              return function () {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('mouseup', onUp);
              };
            }, []);
            var videoRefs = React.useRef({});
            function setVidRef(key) { return function (el) { if (el) videoRefs.current[key] = el; }; }
            var current = st.override || live || 'idle';
            // 主题仅依据 EVA 已判定的真实状态切换；不改模型请求、会话或 host 状态机。
            React.useEffect(function () {
              var root = typeof document !== 'undefined' ? document.documentElement : null;
              if (!root) return;
              if (current === 'war') root.setAttribute('data-eva-mode', 'war');
              else root.removeAttribute('data-eva-mode');
              return function () {
                if (root.getAttribute('data-eva-mode') === 'war') root.removeAttribute('data-eva-mode');
              };
            }, [current]);
            // 切换时：目标状态从头播放，其他状态暂停
            React.useEffect(function () {
              for (var k in videoRefs.current) {
                var v = videoRefs.current[k];
                if (!v) continue;
                if (k === current) {
                  try { v.currentTime = 0; } catch (e) {}
                  var p = v.play();
                  if (p && typeof p.catch === 'function') p.catch(function () {});
                } else {
                  try { v.pause(); } catch (e) {}
                }
              }
            }, [current]);
            // Hero 页仍保留工作态视频节点作预加载，避免切入工作会话时重新挂载并等待首帧解码。
            var vids = [
              ['idle', '/api/eva-pet/idle.webm'],
              ['thinking', '/api/eva-pet/think.webm'],
              ['working', '/api/eva-pet/work.webm'],
              ['reporting', '/api/eva-pet/report.webm'],
              ['war', '/api/eva-pet/war.webm'],
            ];
            var els = [];
            for (var i = 0; i < vids.length; i++) {
              var v = vids[i];
              var cfg = st.configs[v[0]] || { top: 73, left: 1274, height: 860 };
              var active = !hero && current === v[0];
              els.push(React.createElement('video', {
                key: v[0],
                src: v[1],
                autoPlay: true,
                muted: true,
                loop: true,
                playsInline: true,
                preload: 'auto',
                ref: setVidRef(v[0]),
                onMouseDown: active && st.panelOpen ? onDown : undefined,
                style: {
                  position: 'fixed',
                  top: cfg.top + 'px',
                  left: cfg.left + 'px',
                  height: cfg.height + 'px',
                  width: 'auto',
                  opacity: active ? 1 : 0,
                  transition: hero ? 'none' : 'opacity 0.12s linear',
                  pointerEvents: active && st.panelOpen ? 'auto' : 'none',
                  cursor: active && st.panelOpen ? 'grab' : 'default',
                  userSelect: 'none',
                },
              }));
            }
            return React.createElement('div', { style: { position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none', overflow: 'hidden' } }, els);
          }
        );
      });

      // ── 推理强度滑块（会话区滑动变阻器）──
      // 复用 dsh-client-ui-model-selection 的 ModelDirectory 机制（同 liang-intensity-skin）：
      //   读当前 provider/model + reasoning.efforts 档位 → 滑块值映射到档位，
      //   拖动/松手时 directory.select() 提交推理强度（下一次模型请求生效）。
      //   MAX(100) → 立即 animSetOverride('war') 切战争立绘（立绘即时，不强求模型即时）。
      function useModelStore(directory) {
        var state = React.useState({ has: false, cur: null, efforts: [], groups: [] });
        var setState = state[1];
        React.useEffect(function () {
          if (!directory) return;
          var alive = true;
          function sync() {
            if (!alive) return;
            try {
              var snap = directory.getSnapshot ? directory.getSnapshot() : null;
              var cur = snap && snap.current ? snap.current : null;
              var efforts = [];
              var groups = snap && Array.isArray(snap.groups) ? snap.groups : [];
              if (cur) {
                var group = groups.find(function (g) { return g.id === cur.provider; });
                var model = group && (group.models || []).find(function (m) { return m.id === cur.model; });
                if (model && model.reasoning && Array.isArray(model.reasoning.efforts)) {
                  efforts = model.reasoning.efforts;
                }
              }
              setState({ has: !!cur, cur: cur, efforts: efforts, groups: groups });
            } catch (e) {}
          }
          var un = typeof directory.subscribe === 'function' ? directory.subscribe(sync) : null;
          sync();
          return function () { alive = false; if (un) { try { un(); } catch (e) {} } };
        }, [directory]);
        return state[0];
      }
      slots.inject('conversation.input.model', function () {
        return slots.register(
          { name: 'conversation.input.model', id: 'eva-model-select', priority: -1 },
          function (props) {
            var sessionId = props && props.sessionId;
            var openArr = React.useState(false);
            var open = openArr[0];
            var setOpen = openArr[1];
            var paneArr = React.useState('root');
            var pane = paneArr[0];
            var setPane = paneArr[1];
            var triggerRef = React.useRef(null);
            var posArr = React.useState(null);
            var pos = posArr[0];
            var setPos = posArr[1];
            var errArr = React.useState(null);
            var err = errArr[0];
            var setErr = errArr[1];
            // 拖动中的连续滑块值（0-100）；松手时才吸附到档位提交，让滑动流畅不顿挫。
            var dragValArr = React.useState(
              (function () {
                var i = -1;
                var e = null;
                try { if (ctx.modelDirectories && sessionId) { e = ctx.modelDirectories.directoryFor(sessionId); } } catch (ex) {}
                return (e && e.store && e.store.getSnapshot && e.store.getSnapshot().current && e.store.getSnapshot().groups) ? 0 : 0;
              })()
            );
            var dragVal = dragValArr[0];
            var setDragVal = dragValArr[1];

            var mdir = null;
            try {
              if (ctx.modelDirectories && sessionId) {
                var d = ctx.modelDirectories.directoryFor(sessionId);
                mdir = d && d.store ? d : null;
              }
            } catch (e) {}
            var dir = mdir ? mdir.store : null;
            var loadFn = mdir && mdir.load ? function () { try { mdir.load().catch(function () {}); } catch (e) {} } : null;
            // 注意：必须用闭包调用 mdir.select(sel)，保留 this（ModelDirectory.select 是类方法，
            // 内部用 this.store/this.sessions；裸引用后再调用会丢 this 导致静默失败 "没反应"）。
            var selectFn = mdir && mdir.select ? function (sel) { return mdir.select(sel); } : null;
            var m = useModelStore(dir);
            var st = useAnim();
            var current = m.cur;
            var efforts = m.efforts || [];
            var groups = m.groups || [];

            function ensureLoad() {
              if (loadFn) loadFn();
            }

            var curGroup = null;
            var curModel = null;
            if (current) {
              for (var gi = 0; gi < groups.length; gi++) {
                if (groups[gi].id === current.provider) { curGroup = groups[gi]; break; }
              }
              if (curGroup) {
                for (var mi2 = 0; mi2 < curGroup.models.length; mi2++) {
                  if (curGroup.models[mi2].id === current.model) curModel = curGroup.models[mi2];
                }
              }
            }
            var modelLabel = curModel ? (curModel.name || current.model) : (current ? current.model : '选择模型');
            var effortNames = {};
            for (var ei = 0; ei < efforts.length; ei++) effortNames[efforts[ei].id] = efforts[ei].name;
            var effectiveEffort = current && current.reasoningEffort !== void 0 ? current.reasoningEffort : (curModel && curModel.reasoning && curModel.reasoning.defaultEffort);
            var effortLabel = effectiveEffort === void 0 ? '默认' : (effortNames[effectiveEffort] || effectiveEffort);
            var committedIdx = -1;
            if (efforts.length > 1) {
              if (effectiveEffort !== void 0) {
                for (var ci = 0; ci < efforts.length; ci++) { if (efforts[ci].id === effectiveEffort) { committedIdx = ci; break; } }
              }
              if (committedIdx < 0) committedIdx = 0;
            }
            var sliderVal = efforts.length > 1 ? Math.round(committedIdx / (efforts.length - 1) * 100) : 0;
            // atMax 基于拖动中的 dragVal（即时预览战争色/立绘），初始= sliderVal（当前已生效档位）
            var atMax = dragVal >= 99;

            var warRed = '#ff5a2a';
            var isWarStyle = { background: 'rgba(60,8,8,0.92)', border: '1px solid rgba(255,120,60,0.85)', boxShadow: '0 0 14px rgba(255,90,42,0.35)' };
            var normalStyle = { background: 'rgba(6,9,13,0.92)', border: '1px solid rgba(126,156,190,0.4)', boxShadow: 'none' };

            function commitEffort(pct) {
              if (!selectFn || efforts.length < 1 || !current) return;
              var pctN = Math.max(0, Math.min(100, Number(pct) || 0));
              var idx = Math.round(pctN / 100 * (efforts.length - 1));
              idx = Math.max(0, Math.min(efforts.length - 1, idx));
              var effort = efforts[idx];
              if (!effort) return;
              animSetOverride(pctN >= 99 ? 'war' : null);
              if (effort.id !== effectiveEffort) {
                try {
                  selectFn({ provider: current.provider, model: current.model, reasoningEffort: effort.id }).then(function () {
                    setErr(null);
                  }).catch(function (e) {
                    setErr('强度提交失败：' + ((e && e.message) || String(e)));
                  });
                } catch (e) { setErr('强度提交异常：' + ((e && e.message) || String(e))); }
              }
            }

            function chooseModel(provider, modelId) {
              if (!selectFn) return;
              try {
                selectFn({ provider: provider, model: modelId }).then(function () {
                  setErr(null);
                  setPane('root');
                }).catch(function (e) {
                  setErr('模型切换失败：' + ((e && e.message) || String(e)));
                });
              } catch (e) { setErr('模型切换异常：' + ((e && e.message) || String(e))); }
            }

            // 打开弹窗：计算 trigger 正上方定位
            function openMenu() {
              setPane('root');
              setPos(null);
              setErr(null);
              ensureLoad();
              setOpen(true);
            }
            React.useEffect(function () {
              if (!open) { setPos(null); return; }
              var raf = window.requestAnimationFrame(function () {
                var t = triggerRef.current;
                if (!t) { setPos(null); return; }
                var r = t.getBoundingClientRect();
                var vh = window.innerHeight || 800;
                setPos({
                  bottom: Math.max(8, vh - r.top),
                  right: Math.max(8, window.innerWidth - r.right + 4),
                  maxH: Math.max(120, r.top - 12),
                });
              });
              return function () { window.cancelAnimationFrame(raf); };
            }, [open]);

            React.useEffect(function () {
              if (!open) return;
              function onDown(e) {
                var box = document.getElementById('eva-model-select-pop');
                if (box && box.contains(e.target)) return;
                var trig = document.getElementById('eva-model-select-trigger');
                if (trig && trig.contains(e.target)) return;
                setOpen(false);
              }
              document.addEventListener('mousedown', onDown);
              return function () { document.removeEventListener('mousedown', onDown); };
            }, [open]);
            React.useEffect(function () {
              if (open && groups.length === 0 && loadFn) loadFn();
            }, [open]);
            // 挂载时自动加载模型目录，恢复当前模型选择（刷新/新会话后不用手动重选）
            React.useEffect(function () {
              if (loadFn) loadFn();
              // eslint-disable-next-line react-hooks/exhaustive-deps
            }, [sessionId]);
            // 当前档位变化时，若未在拖动，把滑块值同步到当前档位
            React.useEffect(function () {
              setDragVal(sliderVal);
              // eslint-disable-next-line react-hooks/exhaustive-deps
            }, [sliderVal, open]);

            var triggerStyle = {
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              height: '26px', padding: '0 8px', borderRadius: '7px',
              background: 'rgba(6,9,13,0.55)', border: '1px solid rgba(126,156,190,0.3)',
              color: '#d7dee8', cursor: 'pointer', fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',
              fontSize: '11px', letterSpacing: '0.3px', whiteSpace: 'nowrap',
            };
            var mlStyle = { fontWeight: 600, color: '#e7ebef' };
            var elStyle = { color: atMax ? warRed : '#7fa7d9', fontSize: '10px' };

            var pop = null;
            if (open && pos) {
              var popoverStyle = {
                position: 'absolute',
                left: 0,
                bottom: 'calc(100% + 8px)',
                zIndex: 90,
                width: '240px',
                maxHeight: pos.maxH,
                overflowY: 'auto',
                background: 'rgba(8,11,16,0.97)',
                border: '1px solid rgba(126,156,190,0.4)',
                borderRadius: '12px',
                boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
                fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',
                padding: '6px',
              };
              var cellStyle = {
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                width: '100%', textAlign: 'left', background: 'transparent', border: 'none',
                padding: '11px 12px', borderRadius: '8px', color: '#d7dee8', cursor: 'pointer', fontSize: '12px',
              };
              var cellHover = { background: 'rgba(126,156,190,0.12)' };
              var cellLabel = { fontSize: '10px', color: '#7d8b9c', letterSpacing: '0.5px' };
              var cellValue = { fontWeight: 600, color: '#e7ebef', marginTop: '2px' };
              var backBtn = {
                display: 'inline-flex', alignItems: 'center', gap: '4px',
                background: 'transparent', border: 'none', color: '#7fa7d9', cursor: 'pointer',
                fontSize: '11px', padding: '4px 2px', marginBottom: '4px',
              };

              if (pane === 'root') {
                // 两个按钮：当前模型 / 当前推理强度
                var cellContent = [
                  err ? React.createElement('div', { key: 'err', style: { padding: '8px 10px', margin: '4px 2px 8px', borderRadius: '7px', background: 'rgba(220,60,50,0.15)', border: '1px solid rgba(220,90,70,0.5)', color: '#ffc0b0', fontSize: '10px', lineHeight: '1.5' } }, err) : null,
                  React.createElement('button', {
                    key: 'model',
                    type: 'button',
                    onClick: function () { setPane('model'); },
                    style: Object.assign({}, cellStyle),
                  },
                    React.createElement('span', { style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
                      React.createElement('span', { style: cellLabel }, '当前模型'),
                      React.createElement('span', { style: cellValue }, modelLabel)
                    ),
                    React.createElement('span', { style: { color: '#5d6a78', fontSize: '11px' } }, '›')
                  ),
                  React.createElement('button', {
                    key: 'effort',
                    type: 'button',
                    onClick: function () { setPane('effort'); },
                    style: Object.assign({}, cellStyle),
                  },
                    React.createElement('span', { style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
                      React.createElement('span', { style: cellLabel }, '当前推理强度'),
                      React.createElement('span', { style: Object.assign({}, cellValue, { color: atMax ? warRed : '#e7ebef' }) }, effortLabel)
                    ),
                    React.createElement('span', { style: { color: '#5d6a78', fontSize: '11px' } }, '›')
                  ),
                ];
                pop = React.createElement('div', { id: 'eva-model-select-pop', style: popoverStyle }, cellContent);
              } else if (pane === 'model') {
                // 模型列表
                var modelEls = [];
                if (groups.length === 0) {
                  modelEls.push(React.createElement('div', { key: 'empty', style: { padding: '14px', textAlign: 'center', color: '#5d6a78', fontSize: '11px' } }, '加载模型目录…'));
                } else {
                  for (var gg = 0; gg < groups.length; gg++) {
                    (function (g) {
                      var groupTitle = React.createElement('div', { key: 't', style: { fontSize: '10px', color: '#6b7a8c', padding: '6px 8px 3px', letterSpacing: '0.5px' } }, g.name);
                      var rows = [groupTitle];
                      for (var mm = 0; mm < g.models.length; mm++) {
                        (function (mod) {
                          var selModel = current && current.provider === g.id && current.model === mod.id;
                          rows.push(React.createElement('button', {
                            key: 'm' + mod.id,
                            type: 'button',
                            onClick: function () { chooseModel(g.id, mod.id); },
                            style: Object.assign({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', textAlign: 'left', background: 'transparent', border: 'none', padding: '9px 10px', borderRadius: '7px', color: '#cfd8e4', cursor: 'pointer', fontSize: '12px' }, selModel ? { background: 'rgba(59,130,246,0.16)', color: '#8bb8ff' } : null),
                          },
                            React.createElement('span', { style: { fontWeight: 500 } }, mod.name),
                            selModel ? React.createElement('span', { style: { color: '#3b82f6', fontSize: '11px' } }, '✓') : null
                          ));
                        })(g.models[mm]);
                      }
                      modelEls.push(React.createElement('div', { key: g.id }, rows));
                    })(groups[gg]);
                  }
                }
                pop = React.createElement('div', { id: 'eva-model-select-pop', style: popoverStyle },
                  React.createElement('button', { type: 'button', onClick: function () { setPane('root'); }, style: backBtn }, '‹ 返回'),
                  err ? React.createElement('div', { key: 'err', style: { padding: '8px 10px', margin: '2px 2px 8px', borderRadius: '7px', background: 'rgba(220,60,50,0.15)', border: '1px solid rgba(220,90,70,0.5)', color: '#ffc0b0', fontSize: '10px', lineHeight: '1.5' } }, err) : null,
                  modelEls
                );
              } else {
                // effort：滑动变阻器
                var effortPanel = React.createElement('div', { style: { padding: '4px 8px 8px' } },
                  React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' } },
                    React.createElement('span', { style: { fontSize: '11px', color: '#b8c4d2', letterSpacing: '1px' } }, '思考强度'),
                    React.createElement('span', { style: { fontSize: '11px', color: atMax ? warRed : '#7fa7d9', fontWeight: atMax ? 700 : 500 } }, atMax ? '战争形态' : effortLabel)
                  ),
                  React.createElement('div', { style: Object.assign({ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', borderRadius: '8px' }, atMax ? isWarStyle : normalStyle) },
                    React.createElement('input', {
                      type: 'range', min: 0, max: 100, step: 1,
                      value: String(dragVal),
                      disabled: efforts.length < 1,
                      // 拖动中：仅连续更新本地 dragVal（即时预览战争色/立绘），不提交 → 滑动流畅
                      onChange: function (e) { setDragVal(Number(e.target.value)); },
                      // 松手 / 键盘结束：吸附到档位并提交
                      onPointerUp: function (e) {
                        setDragVal(Number(e.target.value));
                        commitEffort(e.target.value);
                      },
                      onKeyUp: function (e) { commitEffort(e.target.value); },
                      style: { width: '100%', accentColor: atMax ? warRed : '#3b82f6', cursor: 'pointer' },
                      title: 'EVA 思考强度（MAX = 战争形态）',
                    })
                  ),
                  React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '9px', color: '#5d6a78' } },
                    React.createElement('span', null, '低'),
                    React.createElement('span', null, atMax ? '战争' : (effectiveEffort === void 0 ? '默认' : effortLabel)),
                    React.createElement('span', null, 'MAX')
                  )
                );
                pop = React.createElement('div', { id: 'eva-model-select-pop', style: popoverStyle },
                  React.createElement('button', { type: 'button', onClick: function () { setPane('root'); }, style: backBtn }, '‹ 返回'),
                  err ? React.createElement('div', { key: 'err', style: { padding: '8px 10px', margin: '2px 2px 8px', borderRadius: '7px', background: 'rgba(220,60,50,0.15)', border: '1px solid rgba(220,90,70,0.5)', color: '#ffc0b0', fontSize: '10px', lineHeight: '1.5' } }, err) : null,
                  effortPanel
                );
              }
            }

            return React.createElement('div', { className: 'eva-model-select-root', style: { display: 'inline-flex', alignItems: 'center', position: 'relative' } },
              React.createElement('button', {
                id: 'eva-model-select-trigger',
                ref: triggerRef,
                type: 'button',
                onPointerDown: function (e) { e.stopPropagation(); },
                onClick: function (e) { e.stopPropagation(); if (open) setOpen(false); else openMenu(); },
                style: Object.assign({}, triggerStyle, atMax ? { border: '1px solid rgba(255,120,60,0.6)', color: '#ffc3a0' } : null),
                title: '选择模型与思考强度（MAX = 战争形态）',
              },
                React.createElement('span', { style: mlStyle }, modelLabel),
                React.createElement('span', null, ' · '),
                React.createElement('span', { style: elStyle }, effortLabel)
              ),
              pop
            );
          }
        );
      });

slots.inject('shell.overlay', function () {
        return slots.register(
          { name: 'shell.overlay', id: 'eva-hero-greeting' },
          function () {
            var hero = useHeroVisible();
            var state = React.useState(null);
            var rect = state[0];
            React.useEffect(function () {
              var un = subscribeRect(function (r) { state[1](r); });
              // 品牌检测可能在订阅前已完成（pet 组件先挂载），补读当前值避免错过
              state[1](brandRect);
              return un;
            }, []);
            if (!rect) return null;
            var wrapStyle = {
              position: 'fixed',
              top: (rect.top - 30) + 'px',
              left: rect.left + 'px',
              width: rect.width + 'px',
              zIndex: 2,
              pointerEvents: 'none',
              textAlign: 'center',
              visibility: hero ? 'visible' : 'hidden',
            };
            return React.createElement('div', { className: 'eva-hero-greeting', style: wrapStyle },
              React.createElement('div', { style: { color: '#e7ebef', fontSize: '34px', fontWeight: 600, letterSpacing: '3px', fontFamily: 'system-ui, "PingFang SC", "Microsoft YaHei", sans-serif', marginBottom: '4px', whiteSpace: 'nowrap' } }, '欢迎回来 专员'),
              React.createElement('div', { style: { color: '#a1a9b2', fontSize: '11px', letterSpacing: '1.5px', fontFamily: 'monospace', opacity: 0.75, lineHeight: 1.9, whiteSpace: 'nowrap' } },
                '本终端由卡塞尔学院执行部授权 输入内容将归档至学院库'
              )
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
