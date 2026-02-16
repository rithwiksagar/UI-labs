"use client";
import { clsx } from "clsx";
import { motion } from "motion/react";
import { IoMenuOutline } from "react-icons/io5";
import { GoHome } from "react-icons/go";
import { VscGraph } from "react-icons/vsc";
import { FaRegUser } from "react-icons/fa";
import { IoNotificationsOutline } from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";
import { useState } from "react";

interface link {
  title: string;
  icon: React.ReactNode;
}
const links: link[] = [
  {
    title: "Home",
    icon: <GoHome />,
  },
  {
    title: "Activity",
    icon: <VscGraph />,
  },
  {
    title: "User",
    icon: <FaRegUser />,
  },
  {
    title: "Notifications",
    icon: <IoNotificationsOutline />,
  },
  {
    title: "Settings",
    icon: <IoSettingsOutline />,
  },
];
export default function SideBar() {
  const cardShadow =
    "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_69px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]";
  const [isOpen, setIsOpen] = useState(false);
  const sideBarVariants = {
    open: {
      width: "148px",
    },
    closed: {
      width: "60px",
    },
  };
  const childVariant = {
    open: {
      opacity: 1,
      y: 0,
    },
    closed: {
      opacity: 0,
      y: -10,
    },
  };
  const parentVariant = {
    open: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
    closed: {
      transiton: {
        staggerChildren: 0.5,
        delayChildren: -1,
      },
    },
  };
  return (
    <div className="bg-white">
      <motion.nav
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={sideBarVariants}
        transition={{ duration: 0.3 }}
        exit="closed"
        className={clsx(
          cardShadow,
          " h-screen border-r border-neutral-200 rounded-md bg-white",
        )}
      >
        <div
          className="flex items-center gap-2 p-4 cursor-pointer"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          <div
            className={clsx(
              cardShadow,
              "text-xl border border-neutral-100 text-neutral-800 p-1 rounded-md",
            )}
          >
            <IoMenuOutline />
          </div>
          <motion.div
            variants={childVariant}
            className={`font-light text-[16px] text-neutral-800 ${!isOpen && "sr-only"}`}
          >
            menu
          </motion.div>
        </div>

        <motion.ul
          variants={parentVariant}
          className="flex flex-col justify-center mt-1"
        >
          {links.map((item) => (
            <motion.li
              variants={childVariant}
              key={item.title}
              className="flex justify-start items-center gap-2 my-3 ml-6 cursor-pointer"
            >
              <span className="text-neutral-700 text-lg">{item.icon}</span>
              <span className="text-neutral-700 text-[14px]">
                {isOpen && item.title}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.nav>
    </div>
  );
}
