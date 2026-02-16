"use client";
import clsx from "clsx";
import { IoLogoStencil } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { TbMessage } from "react-icons/tb";
import { TbComponents } from "react-icons/tb";
import { FiPlus } from "react-icons/fi";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
const cardShadow =
  "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_69px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]";

export default function CardComp() {
  const [cardModal, setCardModal] = useState(true);

  return (
    <>
      <AnimatePresence>
        {cardModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(8px)" }}
            className="bg-neutral-50 flex justify-center items-center h-screen"
          >
            <div
              className={clsx(
                "bg-white w-80 min-h-120 h-120 rounded-xl",
                cardShadow,
                "p-6 flex flex-col",
              )}
            >
              <h2 className="font-semibold text-[14px] text-neutral-900">
                SparkUI Components
              </h2>
              <p className="text-neutral-500 text-[12px] py-2">
                A modern React UI library for building sleek, consistent
                interfaces.
              </p>
              <div className="flex items-center justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={clsx(
                    cardShadow,
                    "p-1 px-1.5 my-2 rounded-md font-medium text-[14px]",
                    "flex justify-center items-center gap-2 border border-neutral-200 cursor-pointer text-neutral-900",
                  )}
                  onClick={() => {
                    setCardModal(false);
                  }}
                >
                  <IoLogoStencil />
                  SparkUI
                  <RxCross2 className="text-neutral-900 w-4 h-4" />
                </motion.button>
              </div>
              <div className="flex-1 mt-2 mb-2 bg-gray-50 rounded-xl relative border border-neutral-300">
                <motion.div
                  initial={{ opacity: 0, filter: "blur(6px)", scale: 0.95 }}
                  whileHover={{ opacity: 1, filter: "blur(0px)", scale: 1.01 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex flex-col bg-white h-full w-full border border-neutral-200 rounded-xl divide-y divide-neutral-200 absolute"
                >
                  <div className="flex gap-4 p-4">
                    <div
                      className={clsx(
                        "flex justify-center items-center w-11 h-10 rounded-xl border border-neutral-200",
                        cardShadow,
                      )}
                    >
                      <TbComponents className="h-5 w-5 text-neutral-600" />
                    </div>
                    <div className="flex flex-col ">
                      <p className="text-[12px] font-medium text-neutral-900">
                        Spark UI components
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        A collection of UI components
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4">
                    <div
                      className={clsx(
                        "flex justify-center items-center w-11 h-10 rounded-xl border border-neutral-200",
                        cardShadow,
                      )}
                    >
                      <TbMessage className="h-5 w-5 text-neutral-600" />
                    </div>
                    <div className="flex flex-col ">
                      <p className="text-[12px] font-medium text-neutral-900">
                        Spark UI kit
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Build modern interfaces effortlessly
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4">
                    <div
                      className={clsx(
                        "flex justify-center items-center w-11 h-10 rounded-xl border border-neutral-200",
                        cardShadow,
                      )}
                    >
                      <IoLogoStencil className="h-5 w-5 text-neutral-600" />
                    </div>
                    <div className="flex flex-col ">
                      <p className="text-[12px] font-medium text-neutral-900">
                        Our Logo
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Home of UI components
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4">
                    <div
                      className={clsx(
                        "flex justify-center items-center w-11 h-10 rounded-xl border border-neutral-200",
                        cardShadow,
                      )}
                    >
                      <FiPlus className="h-5 w-5 text-neutral-600" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <p className="text-[12px] font-medium text-neutral-900">
                        Create Project
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Get started with your components
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
