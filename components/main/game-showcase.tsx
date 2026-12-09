"use client";

import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
  ArrowTopRightOnSquareIcon,
  ArrowPathIcon,
  PlayIcon,
  SparklesIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { slideInFromLeft, slideInFromTop } from "@/lib/motion";
import { withBasePath } from "@/lib/utils";

const GAME_URL = withBasePath("/games/graveyard-shift/index.html");
const COVER_URL = withBasePath("/games/graveyard-shift/og.jpg");

const KEYBOARD_CONTROLS = [
  { key: "W A S D", action: "前后左右移动" },
  { key: "鼠标左键", action: "开火射击" },
  { key: "鼠标右键", action: "红点开镜瞄准" },
  { key: "R", action: "更换弹匣" },
  { key: "F / E", action: "互动 / 购买 / 修窗 / 搜刮" },
  { key: "Shift", action: "按住冲刺" },
  { key: "Space", action: "跳跃" },
  { key: "Q / 1 / 2", action: "切换主副武器" },
  { key: "V", action: "近战匕首（击杀 +130 分）" },
  { key: "G", action: "投掷手雷" },
  { key: "P / Esc", action: "暂停与设置菜单" },
] as const;

const SURVIVAL_TIPS = [
  "封堵路边餐馆与加油站的木窗，延缓丧尸突入速度并获取积分。",
  "命中 +10 分、击杀 +60 分、爆头 +100 分，积攒分数解锁新区域与墙上武器。",
  "长按互动键搜刮车辆、补给箱与储物柜，可获得弹药、护甲或稀有枪械。",
  "尽早恢复电站供电，解锁更多强化设施；手机端访问自动适配触屏操控。",
] as const;

export const GameShowcase = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const handleStart = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    if (!isPlaying) {
      setIsPlaying(true);
    }

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await stageEl.requestFullscreen();
      }
    } catch {
      // Fallback: open game in new tab if fullscreen API is blocked
      window.open(GAME_URL, "_blank", "noopener,noreferrer");
    }
  }, [isPlaying]);

  const handleReload = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  const handleStop = useCallback(async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore fullscreen exit errors
      }
    }
    setIsPlaying(false);
  }, []);

  return (
    <section
      id="games"
      className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-16 flex flex-col items-center"
    >
      {/* Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full flex flex-col items-center text-center mb-10"
      >
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[14px] border border-[#7042f88b] opacity-[0.95]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[8px] h-5 w-5" />
          <span className="Welcome-text text-[13px] font-medium">
            星际游戏舱 · 站内即开即玩
          </span>
        </motion.div>

        <motion.h2
          variants={slideInFromLeft(0.2)}
          className="text-3xl md:text-5xl font-bold text-white mt-4"
        >
          精选 3D 游戏：
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400">
            夜班尸潮
          </span>
        </motion.h2>

        <motion.p
          variants={slideInFromLeft(0.35)}
          className="text-gray-300 text-sm md:text-base max-w-2xl mt-3 leading-relaxed"
        >
          基于 Three.js 与 WebGL2 打造的 3D 回合制丧尸生存射击游戏（Graveyard Shift CN）。
          无需下载安装，点击下方封面即可在 16:9 站内星际舱中直接开战，支持全屏与新窗口畅玩。
        </motion.p>
      </motion.div>

      {/* Main Game Console Card */}
      <div className="w-full rounded-2xl border border-[#7042f866] bg-[#0a041f]/80 backdrop-blur-md shadow-[0_0_50px_rgba(112,66,248,0.22)] overflow-hidden">
        {/* Top Status & Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 md:px-6 py-3.5 border-b border-[#7042f833] bg-[#060214]/90">
          <div className="flex items-center gap-3">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isPlaying
                  ? "bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-pulse"
                  : "bg-purple-400 shadow-[0_0_8px_#a855f7]"
              }`}
            />
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold text-sm md:text-base">
                夜班尸潮 · Graveyard Shift CN
              </span>
              <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/30">
                {isPlaying ? "运行中" : "点击封面启动"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isPlaying ? (
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 transition shadow-md shadow-purple-900/40"
              >
                <PlayIcon className="w-4 h-4" />
                立即启动
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleReload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium text-gray-200 bg-white/5 hover:bg-white/10 border border-white/15 transition"
                >
                  <ArrowPathIcon className="w-4 h-4" />
                  重新加载
                </button>
                <button
                  type="button"
                  onClick={handleStop}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium text-gray-200 bg-white/5 hover:bg-rose-500/20 hover:text-rose-200 border border-white/15 hover:border-rose-400/40 transition"
                >
                  <XMarkIcon className="w-4 h-4" />
                  返回封面
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium text-purple-100 bg-[#7042f8]/25 hover:bg-[#7042f8]/45 border border-[#7042f8]/50 transition"
            >
              {isFullscreen ? (
                <>
                  <ArrowsPointingInIcon className="w-4 h-4" />
                  退出全屏
                </>
              ) : (
                <>
                  <ArrowsPointingOutIcon className="w-4 h-4" />
                  全屏游玩
                </>
              )}
            </button>

            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs md:text-sm font-medium text-cyan-100 bg-cyan-500/15 hover:bg-cyan-500/30 border border-cyan-400/40 transition"
            >
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              新窗口打开
            </a>
          </div>
        </div>

        {/* 16:9 Stage Area */}
        <div
          ref={stageRef}
          className="relative w-full aspect-video bg-black overflow-hidden"
        >
          {isPlaying ? (
            <iframe
              key={reloadKey}
              src={GAME_URL}
              title="夜班尸潮 - Graveyard Shift CN"
              className="w-full h-full border-0 bg-black"
              allow="fullscreen; autoplay; pointer-lock; gamepad"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={handleStart}
              aria-label="点击封面启动夜班尸潮"
              className="group relative w-full h-full block text-left cursor-pointer focus:outline-none"
            >
              <Image
                src={COVER_URL}
                alt="夜班尸潮（Graveyard Shift CN）游戏封面"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Cosmic dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/90 via-[#030014]/35 to-[#030014]/45 group-hover:via-[#030014]/25 transition-colors duration-300" />

              {/* Top tags */}
              <div className="absolute top-4 left-4 md:top-6 md:left-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/60 text-cyan-300 border border-cyan-400/40 backdrop-blur-sm">
                  WebGL2 · Three.js
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/60 text-purple-200 border border-purple-400/40 backdrop-blur-sm">
                  简体中文完整版
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/60 text-amber-200 border border-amber-400/40 backdrop-blur-sm">
                  键鼠 / 触屏双支持
                </span>
              </div>

              {/* Center Play CTA */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center bg-gradient-to-r from-purple-600/90 to-cyan-500/90 text-white shadow-[0_0_40px_rgba(139,92,246,0.75)] ring-4 ring-white/20 group-hover:scale-110 transition-transform duration-300">
                  <PlayIcon className="w-8 h-8 md:w-10 md:h-10 translate-x-0.5" />
                </div>
                <span className="mt-4 px-5 py-2 rounded-full bg-black/65 border border-purple-400/40 backdrop-blur-md text-white font-semibold text-sm md:text-lg tracking-wide group-hover:border-cyan-400/70 transition-colors">
                  点击封面启动《夜班尸潮》
                </span>
                <span className="mt-2 text-xs md:text-sm text-gray-300 drop-shadow">
                  进入路边餐馆与加油站，在无尽夜班尸潮中坚守到天明
                </span>
              </div>
            </button>
          )}
        </div>

        {/* Operation Guide Section */}
        <div className="p-5 md:p-7 border-t border-[#7042f833] bg-[#070319]/95">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Keyboard & Mouse Controls */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base md:text-lg font-semibold text-white flex items-center gap-2">
                  <span className="inline-block w-1.5 h-5 rounded-full bg-gradient-to-b from-purple-400 to-cyan-400" />
                  操作指南（键鼠 / 触屏）
                </h3>
                <span className="text-xs text-gray-400">
                  点击游戏画面锁定鼠标视角 · 按 Esc 释放
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {KEYBOARD_CONTROLS.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-[#7042f82e] hover:border-[#7042f866] transition"
                  >
                    <kbd className="px-2 py-0.5 text-xs font-mono font-semibold text-cyan-200 bg-[#140a33] border border-purple-400/40 rounded shrink-0">
                      {item.key}
                    </kbd>
                    <span className="text-xs md:text-sm text-gray-300 text-right">
                      {item.action}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Survival Tips */}
            <div className="rounded-xl p-4 bg-gradient-to-b from-purple-950/40 to-cyan-950/20 border border-[#7042f83d]">
              <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
                <span className="inline-block w-1.5 h-5 rounded-full bg-gradient-to-b from-cyan-400 to-purple-400" />
                夜班生存提示
              </h3>
              <ul className="space-y-2.5 text-xs md:text-sm text-gray-300 leading-relaxed">
                {SURVIVAL_TIPS.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-semibold mt-0.5">
                      0{index + 1}.
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
