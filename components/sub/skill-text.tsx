"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const SkillText = () => {
  return (
    <div className="w-full h-auto flex flex-col items-center justify-center">
      <motion.div
        variants={slideInFromTop}
        className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-[0.95]"
      >
        <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
        <h2 className="Welcome-text text-[13px]">
          基于 Next.js 与 Three.js 驱动
        </h2>
      </motion.div>

      <motion.div
        variants={slideInFromLeft(0.5)}
        className="text-[30px] text-white font-medium mt-[10px] text-center mb-[15px]"
      >
        以现代全栈技术构筑星际体验
      </motion.div>

      <motion.div
        variants={slideInFromRight(0.5)}
        className="text-[18px] text-gray-300 mb-10 mt-[10px] text-center tracking-wide"
      >
        每一次灵光乍现，都值得在浩瀚星空中被点亮。
      </motion.div>
    </div>
  );
};
