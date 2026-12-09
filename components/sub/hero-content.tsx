"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";
import { withBasePath } from "@/lib/utils";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row items-center justify-center px-6 md:px-20 mt-28 md:mt-40 w-full z-[20] gap-10"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.95]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            白鸽中栈站 · 中文宇宙星空数字空间
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-4 mt-4 text-4xl sm:text-5xl md:text-6xl font-bold text-white max-w-[640px] w-auto h-auto leading-tight"
        >
          <span>
            漫游无垠星海，畅享{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              星际创意
            </span>{" "}
            与游戏视界。
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base md:text-lg text-gray-300 my-4 max-w-[600px] leading-relaxed"
        >
          欢迎停靠白鸽中栈站！这里汇聚了 3D 动态星空视觉、站内直玩 WebGL 独立游戏《夜班尸潮》以及现代全栈技术实验项目。
        </motion.p>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href="#games"
            className="py-2.5 px-6 button-primary text-center text-white cursor-pointer rounded-lg font-medium border border-[#7042f866]"
          >
            立即游玩《夜班尸潮》
          </a>
          <a
            href="#skills"
            className="py-2.5 px-6 text-center text-gray-200 hover:text-white cursor-pointer rounded-lg border border-white/15 hover:border-purple-400/50 bg-white/[0.03] transition font-medium"
          >
            探索技术星图
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center"
      >
        <Image
          src={withBasePath("/hero-bg.svg")}
          alt="白鸽中栈站宇宙技术图标"
          height={650}
          width={650}
          draggable={false}
          className="select-none"
        />
      </motion.div>
    </motion.div>
  );
};
