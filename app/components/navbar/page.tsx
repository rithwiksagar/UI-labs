"use client"
import { motion } from "motion/react";
import { useState } from "react";

type navLink = {
  title: string;
  href: string;
};
const navLinks: navLink[] = [
  {
    title: "Projects",
    href: "/projects",
  },
  {
    title: "Gallery",
    href: "/gallery",
  },
  {
    title: "Studio",
    href: "/studio",
  },
  {
    title: "Profile",
    href: "/profile",
  },
];

export default function NavBar(){
  const [hover, setHover] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="h-screen w-full flex justify-center items-center bg-neutral-800">
      <nav
        className="flex max-w-6xl py-1.5 px-1.5 border-[3px] border-neutral-600 bg-neutral-800 rounded-full shadow-[inset_0_0_10px_rgba(0,0,0,0.3),3px_3px_10px_rgba(0,0,0,0.3)]"
      >
        {navLinks.map((item, idx) => (

          <motion.button
            onClick={() => {
              setActive(idx)
            }}
            onMouseEnter={() => setHover(idx)}
            onMouseLeave={() => setHover(null)}
            className={`relative cursor-pointer select-none rounded-full px-6 py-3 text-lg
               ${active === idx ? "text-neutral-800" : "text-white"}`}
            key={item.title}
          >
            {hover === idx && (
              <motion.div
                layoutId="hover"
                className="absolute z-0 inset-0 rounded-full border-t border-white/20 bg-neutral-600/30 shadow-[inset_0_0_4px_rgba(255,255,255,0.3)]"
                transition={{
                  layout: { duration: 0.3 },
                }}
              ></motion.div>
            )}
            {active === idx && (
              <motion.div
                layoutId="click"
                className=" absolute z-1 inset-0 rounded-full bg-white/80 border border-white"
                transition={{
                  layout: { duration: 0.3 },
                }}
              ></motion.div>
            )}
            <span className={`relative z-50`}>{item.title}</span>
          </motion.button>
        ))}
      </nav>
    </div>
  );
};