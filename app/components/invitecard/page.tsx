"use client";
import { IoMailOutline } from "react-icons/io5";
import { motion, type Variants } from "motion/react";

export default function InviteCard() {
  const hoverVariants = {
    rest: {
      opacity: 0,
      scale: 1,
    },
    hovered: (delay: number) => ({
      opacity: [0, 1, 0],
      scale: [1, 2.5],
      transition: {
        duration: 3,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 0,
        delay,
      },
    }),
  } as const satisfies Variants;

  return (
    <div className="h-screen bg-gray-100 flex justify-center items-center">
      <motion.div
        whileHover="hovered"
        initial="rest"
        className={` w-100 h-64 rounded-xl shadow-[0_1px_4px_0_rgba(0,0,0,0.1)] border-0.5 border-gray-300
            flex flex-col justify-center items-center mt-16 bg-white`}
      >
        <div className="relative w-full h-full overflow-hidden [mask:linear-gradient(to_top,transparent,black_20%)]">
          <SvgLine />
          <div className="absolute inset-0 flex justify-center items-center">
            <div className="relative h-fit w-fit rounded-full flex justify-center items-center px-2 py-1 font-medium bg-neutral-900 text-white p-1 text-[10px] shadow-sm">
              <IoMailOutline className="pr-1 size-5" />
              Invite this person
              <motion.div
                variants={hoverVariants}
                custom={0}
                className="absolute rounded-full bg-gray-950/5 inset-0"
              ></motion.div>
              <motion.div
                variants={hoverVariants}
                custom={1}
                className="absolute rounded-full bg-gray-950/5 inset-0"
              ></motion.div>
              <motion.div
                variants={hoverVariants}
                custom={2}
                className="absolute rounded-full bg-gray-950/5 inset-0"
              ></motion.div>
            </div>
          </div>
        </div>

        <div className=" pl-6 space-y-2 mb-6">
          <div className="text-[13px] font-medium text-neutral-900">
            Invitations
          </div>
          <div className="text-neutral-600 text-[12px]">
            Fuel your application's growth by making it simple for your
            customers to invite their team.
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const SvgLine = () => {
  return (
    <svg
      viewBox="0 0 288 256"
      fill="none"
      aria-hidden="true"
      className="absolute top-0 left-0 h-60 -mt-9 w-full stroke-gray-950/10 "
    >
      <path
        stroke="url(#line-one-gradient)"
        d="M4 0v112c0 8.837 7.163 16 16 16h248c8.837 0 16 7.163 16 16v112"
      ></path>
      <defs>
        <motion.linearGradient
          gradientUnits="userSpaceOnUse"
          id="line-one-gradient"
          initial={{
            x1: "0%",
            x2: "10%",
          }}
          animate={{
            x1: "90%",
            x2: "100%",
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
        >
          <stop stopColor="oklch(87% 0 0)" />
          <stop offset="0.0" stopColor="oklch(74.6% 0.16 232.661)" />
          <stop offset="0.66" stopColor="oklch(74.6% 0.16 232.661)" />
          <stop offset="0.99" stopColor="oklch(74.6% 0.16 232.661)" />
          <stop offset="1" stopColor="oklch(87% 0 0)" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
};
