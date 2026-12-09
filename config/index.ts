import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: "白鸽中栈站 | 宇宙星空与独立游戏空间",
  description:
    "欢迎来到白鸽中栈站——融合 3D 动态星空、站内 WebGL 独立游戏《夜班尸潮》与现代全栈创意的中文宇宙主题网站。",
  keywords: [
    "白鸽中栈站",
    "宇宙星空网站",
    "夜班尸潮",
    "Graveyard Shift",
    "WebGL 游戏",
    "Three.js",
    "Next.js",
    "React",
    "全栈开发",
    "星空主题",
  ] as Array<string>,
  authors: {
    name: "白鸽中栈站",
    url: "https://github.com/xiaobai0714/baige-station",
  },
} as const;
