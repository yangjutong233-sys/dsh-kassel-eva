/**
 * @local/eva-pet — Host 半部分（自包含部署版）
 *
 * 素材全部位于本插件包内的 assets/，通过 import.meta.url 相对定位，
 * 不依赖任何硬编码绝对路径。整包可直接复制到目标 DSH 的
 * profiles/node_modules/@local/ 下使用。
 *
 * 功能：桌宠素材静态路由（含 HTTP Range 分段）+ EVA 状态机
 *（idle/thinking/working/reporting/war 真实状态驱动）。
 *
 * 素材契约（客户端 client.js 依赖这些路由，不要改 path）：
 *   /api/eva-pet/eva.webm、poster.png、idle.webm、think.webm、
 *   work.webm、report.webm、war.webm、status
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.join(__dirname, 'assets');

export default {
  name: '@local/eva-pet',
  inject: ['webServer', 'fs'],
  apply(ctx) {
    const VIDEO_PATH = path.join(ASSETS, 'eva-idle.webm');
    const POSTER_PATH = path.join(ASSETS, 'eva-idle-poster.png');
    const IDLE_WORK_PATH = path.join(ASSETS, 'eva-idle-work.webm');
    const THINK_PATH = path.join(ASSETS, 'eva-think.webm');
    const WORK_PATH = path.join(ASSETS, 'eva-work.webm');
    const REPORT_PATH = path.join(ASSETS, 'eva-report.webm');
    const WAR_PATH = path.join(ASSETS, 'eva-war.webm');

    // ── EVA 状态机：per-session 计数，供 Web 桌宠切换动作 ──
    // idle 待机 / thinking 思考 / working 工作 / reporting 汇报 / war 战争模式
    const WAR_MODELS = new Set(['deepseek-v4-flash', 'deepseek-v4-pro']);
    const BLACKLIST_SESSIONS = new Set(['session-weixin-bridge']);
    const stateBySession = new Map();
    function rec(sid) {
      let s = stateBySession.get(sid);
      if (!s) { s = { tools: 0, streams: 0, running: false, hadText: false, recentTextAt: 0, pendingReportUntil: 0, modelConfig: undefined }; stateBySession.set(sid, s); }
      return s;
    }
    const REPORT_HOLD_MS = 4000;
    function isWarConfig(mc) {
      if (!mc) return false;
      return WAR_MODELS.has(mc.model) && String(mc.effort).toLowerCase() === 'max';
    }
    function compute(sid) {
      const s = rec(sid);
      if (isWarConfig(s.modelConfig)) return 'war';
      if (s.tools > 0) return 'working';
      if (s.streams > 0) return 'thinking';
      if (Date.now() < s.pendingReportUntil) return 'reporting';
      if (s.running) return 'thinking';
      return 'idle';
    }
    function globalState() {
      const order = { idle: 0, thinking: 1, reporting: 2, working: 3, war: 4 };
      let best = 'idle';
      for (const [sid] of stateBySession) {
        if (BLACKLIST_SESSIONS.has(sid)) continue;
        const st = compute(sid);
        if (order[st] > order[best]) best = st;
      }
      return best;
    }
    function sessionIdOfAgent(agent) {
      if (!agent) return undefined;
      return agent.sessionId ?? agent.id;
    }
    ctx.on('agent/status', (payload) => {
      const sid = sessionIdOfAgent(payload && payload.agent);
      if (!sid) return;
      const s = rec(sid);
      s.running = payload.status === 'running';
      if (payload.status !== 'running' && s.recentTextAt && Date.now() - s.recentTextAt < 5000) {
        s.pendingReportUntil = Date.now() + REPORT_HOLD_MS;
      }
    });
    function sessionIdOf(exec) {
      const agent = exec && exec.agent;
      if (agent) return agent.sessionId ?? agent.id;
      return undefined;
    }
    ctx.on('tools/pre-execute', function (exec, next) {
      const sid = sessionIdOf(exec);
      if (!sid) return next(exec);
      const s = rec(sid);
      s.tools += 1;
      s.pendingReportUntil = 0;
      return next(exec);
    });
    ctx.on('tools/result', function (exec, result) {
      const sid = sessionIdOf(exec);
      if (!sid) return;
      const s = rec(sid);
      if (s.tools > 0) s.tools -= 1;
    });
    ctx.on('llm/stream', function (options, next) {
      const sid = options && options.sessionId;
      if (!sid) return next(options);
      const s = rec(sid);
      s.modelConfig = { model: options.model, effort: options.reasoningEffort };
      s.streams += 1;
      s.hadText = false;
      s.pendingReportUntil = 0;
      return (async function* () {
        try {
          for await (const chunk of next(options)) {
            if (chunk && typeof chunk.type === 'string' && chunk.type === 'text-delta') s.hadText = true;
            yield chunk;
          }
        } finally {
          if (s.streams > 0) s.streams -= 1;
          if (s.streams === 0 && s.hadText) {
            s.recentTextAt = Date.now();
          }
        }
      })();
    });

    async function serveFile(req, res, path, contentType, maxBytes) {
      const fs = ctx.get('fs');
      if (fs === undefined) {
        res.writeHead(404);
        res.end();
        return;
      }
      let bytes;
      try {
        const target = await fs.resolve(path);
        bytes = await fs.readBytes(target, undefined, maxBytes);
      } catch (err) {
        res.writeHead(404);
        res.end();
        return;
      }
      const total = bytes.length;
      const range = req.headers.range;
      if (typeof range === 'string' && range.startsWith('bytes=')) {
        const m = /^bytes=(\d*)-(\d*)$/.exec(range);
        let start = m && m[1] !== '' ? parseInt(m[1], 10) : 0;
        let end = m && m[2] !== '' ? parseInt(m[2], 10) : total - 1;
        if (Number.isNaN(start)) start = 0;
        if (Number.isNaN(end)) end = total - 1;
        if (start > end || start >= total) {
          res.writeHead(416, { 'Content-Range': 'bytes */' + total });
          res.end();
          return;
        }
        end = Math.min(end, total - 1);
        const chunk = bytes.slice(start, end + 1);
        res.writeHead(206, {
          'Content-Type': contentType,
          'Content-Length': chunk.length,
          'Accept-Ranges': 'bytes',
          'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
          'Cache-Control': 'max-age=3600',
        });
        res.end(chunk);
      } else {
        res.writeHead(200, {
          'Content-Type': contentType,
          'Content-Length': total,
          'Accept-Ranges': 'bytes',
          'Cache-Control': 'max-age=3600',
        });
        res.end(bytes);
      }
    }

    ctx.effect(() => {
      const webServer = ctx.get('webServer');
      if (webServer === undefined) return () => {};
      const disposers = [
        webServer.register({
          kind: 'exact',
          path: '/api/eva-pet/eva.webm',
          handler: (req, res) => serveFile(req, res, VIDEO_PATH, 'video/webm', 64 << 20),
        }),
        webServer.register({
          kind: 'exact',
          path: '/api/eva-pet/poster.png',
          handler: (req, res) => serveFile(req, res, POSTER_PATH, 'image/png', 4 << 20),
        }),
        webServer.register({
          kind: 'exact',
          path: '/api/eva-pet/idle.webm',
          handler: (req, res) => serveFile(req, res, IDLE_WORK_PATH, 'video/webm', 64 << 20),
        }),
        webServer.register({
          kind: 'exact',
          path: '/api/eva-pet/think.webm',
          handler: (req, res) => serveFile(req, res, THINK_PATH, 'video/webm', 64 << 20),
        }),
        webServer.register({
          kind: 'exact',
          path: '/api/eva-pet/work.webm',
          handler: (req, res) => serveFile(req, res, WORK_PATH, 'video/webm', 64 << 20),
        }),
        webServer.register({
          kind: 'exact',
          path: '/api/eva-pet/report.webm',
          handler: (req, res) => serveFile(req, res, REPORT_PATH, 'video/webm', 64 << 20),
        }),
        webServer.register({
          kind: 'exact',
          path: '/api/eva-pet/war.webm',
          handler: (req, res) => serveFile(req, res, WAR_PATH, 'video/webm', 64 << 20),
        }),
        webServer.register({
          kind: 'exact',
          path: '/api/eva-pet/status',
          handler: (req, res) => {
            res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
            res.end(JSON.stringify({ state: globalState() }));
          },
        }),
      ];
      return () => { for (const d of disposers) d(); };
    });
  },
};
