"use client";

import { motion } from "framer-motion";

interface TextOverlayProps {
  title: string;
  subtitle: string;
  align?: "left" | "right" | "center";
}

export default function TextOverlay({ title, subtitle, align = "center" }: TextOverlayProps) {
  let alignmentClass = "items-center text-center";
  if (align === "left") alignmentClass = "items-start text-left ml-[10vw]";
  if (align === "right") alignmentClass = "items-end text-right mr-[10vw]";

  return (
    <div className={`flex flex-col justify-center h-screen ${alignmentClass} pointer-events-auto z-10 p-8`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ amount: 0.5 }}
      >
        <h2 className="text-4xl md:text-6xl font-light text-white tracking-wide mb-4 drop-shadow-md">
          {title}
        </h2>
        <p className="text-xl md:text-2xl text-white/80 font-light drop-shadow-md max-w-xl">
          {subtitle}
        </p>
      </motion.div>
    </div>
  );
}
