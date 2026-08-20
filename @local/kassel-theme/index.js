/**
 * @local/kassel-theme — Host 半部分（自包含部署版）
 *
 * 本文件与「素材路由」完全自包含：所有图片素材位于本插件包内的 assets/ 目录，
 * 通过 import.meta.url 定位本文件所在目录后相对解析，不再依赖任何硬编码的
 * 绝对路径。整包可直接复制到目标 DSH 的 profiles/node_modules/@local/ 下使用。
 *
 * 素材契约（客户端 client.js 依赖这些路由，不要改 path）：
 *   /api/kassel/tree.png
 *   /api/kassel/terminal-background-v1.png
 *   /api/kassel/hud-layer-01.png  …  /api/kassel/hud-layer-09.png
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.join(__dirname, 'assets');
const HUD_LAYERS = [
  'HUD_01_inner_micro_ticks.png', 'HUD_02_inner_cyan_rings.png', 'HUD_03_inner_tech_segments.png',
  'HUD_04_primary_graduations.png', 'HUD_05_mid_technical_arcs.png', 'HUD_06_outer_indicator_ring.png',
  'HUD_07_outer_rim_segments.png', 'HUD_08_outer_glow_halo.png', 'HUD_09_center_guides.png',
];

export default {
  name: '@local/kassel-theme',
  inject: ['webServer', 'fs'],
  apply(ctx) {
    ctx.effect(() => {
      const webServer = ctx.get('webServer');
      if (webServer === undefined) return () => {};
      const fs = ctx.get('fs');
      if (fs === undefined) return () => {};

      const serveImage = (filePath) => async (req, res) => {
        try {
          const target = await fs.resolve(filePath);
          const bytes = await fs.readBytes(target, undefined, 4 << 20);
          res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'max-age=3600' });
          res.end(bytes);
        } catch (err) {
          res.writeHead(404);
          res.end();
        }
      };

      const disposeTree = webServer.register({
        kind: 'exact',
        path: '/api/kassel/tree.png',
        handler: serveImage(path.join(ASSETS, 'world-tree.png')),
      });
      const disposeBackground = webServer.register({
        kind: 'exact',
        path: '/api/kassel/terminal-background-v1.png',
        handler: serveImage(path.join(ASSETS, 'kassel-terminal-background-v1.png')),
      });
      const disposeHudLayers = HUD_LAYERS.map((file, index) => webServer.register({
        kind: 'exact',
        path: `/api/kassel/hud-layer-${String(index + 1).padStart(2, '0')}.png`,
        handler: serveImage(path.join(ASSETS, 'hud-ring-layers', file)),
      }));

      return () => {
        disposeTree();
        disposeBackground();
        for (const dispose of disposeHudLayers) dispose();
      };
    });
  },
};
