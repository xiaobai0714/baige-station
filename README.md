# 白鸽中栈站 (Baige Station)

基于 [sanidhyy/space-portfolio](https://github.com/sanidhyy/space-portfolio) 改造的中文宇宙星空主题网站，内置由 [xiaobai0714/graveyard-shift-cn](https://github.com/xiaobai0714/graveyard-shift-cn) 构建的 3D WebGL 独立游戏《夜班尸潮》。

## 特性

- **中文宇宙星空视觉**：基于 Next.js、Tailwind CSS、Framer Motion 与 React Three Fiber 的 3D 实时星辰与黑洞背景。
- **首页站内游玩《夜班尸潮》**：首屏下方提供专属星际游戏舱，支持封面点击启动、16:9 站内 iframe 运行、全屏游玩、新窗口打开与完整键鼠/触屏操作指南。
- **已修复与优化**：
  - 修复 `components/main/star-background.tsx` 中 `Float32Array(5000)` 非 3 的倍数导致的 Three.js `NaN` 报错（改为 `Float32Array(5001)`）。
  - 在 `next.config.js` 中开启 `images.unoptimized: true`，适配静态托管与各类部署环境。

## 本地开发与构建

```bash
pnpm install
pnpm dev
pnpm build
```
