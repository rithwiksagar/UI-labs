"use client";
import useMousePosition from "@/app/utils/useMousePosition";
import { motion } from "motion/react";
import { useState } from "react";

export default function CursorMask() {
  const { x, y } = useMousePosition();
  const [isHovered, setIsHovered] = useState(false);
  const maskSize = isHovered ? 250 : 30;
  return (
    <main>
      <div className="relative flex justify-center items-center px-40 h-screen font-medium text-3xl">
        Hi, I’m The Narrator. I’m composed. Observant. Controlled. I do what
        needs to be done. I stay organized. I improve quietly. I think things
        through before I move. I value structure, discipline, and steady growth.
        <motion.div
          className="absolute inset-0 flex justify-center items-center bg-white px-40 text-black text-3xl cursor-none mask-[url('/circle.svg')] mask-no-repeat"
          animate={{
            maskPosition: `${x - maskSize / 2}px ${y - maskSize / 2}px`,
            maskSize: maskSize,
          }}
          transition={{
            type: "tween",
            ease: "backOut",
          }}
          style={{
            maskSize: maskSize,
          }}
        >
          <p
            onMouseEnter={() => {
              setIsHovered(true);
            }}
            onMouseLeave={() => {
              setIsHovered(false);
            }}
          >
            I’m Tyler Durden. I’m the voice that doesn’t wait for permission. I
            don’t want comfort — I want impact. I don’t want approval — I want
            truth. I don’t want to fit in — I want to disrupt. I question
            everything.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
