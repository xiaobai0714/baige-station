import Link from "next/link";

import { FOOTER_DATA } from "@/constants";

export const Footer = () => {
  return (
    <div className="relative z-20 w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px] mt-10">
      <div className="w-full flex flex-col items-center justify-center m-auto">
        <div className="w-full h-full flex flex-row items-start justify-around flex-wrap gap-8 mb-8">
          {FOOTER_DATA.map((column) => (
            <div
              key={column.title}
              className="min-w-[200px] h-auto flex flex-col items-center justify-start"
            >
              <h3 className="font-bold text-[16px] text-white mb-2">
                {column.title}
              </h3>
              {column.data.map(({ icon: Icon, name, link }) => {
                const isInternalAnchor = link.startsWith("#");
                return (
                  <Link
                    key={`${column.title}-${name}`}
                    href={link}
                    target={isInternalAnchor ? undefined : "_blank"}
                    rel={isInternalAnchor ? undefined : "noreferrer noopener"}
                    className="flex flex-row items-center my-[10px] text-gray-300 hover:text-[#b49bff] transition"
                  >
                    {Icon && <Icon />}
                    <span className="text-[15px] ml-[6px]">{name}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mb-[20px] text-[14px] text-gray-400 text-center">
          &copy; {new Date().getFullYear()} 白鸽中栈站 · 保留所有权利。
        </div>
      </div>
    </div>
  );
};
