"use client";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { wa } from "@/lib/site";
import { WhatsApp } from "./icons";

export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 700));
  return (
    <AnimatePresence>
      {show && (
        <m.a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="fixed bottom-5 right-5 z-40 grid size-14 cursor-pointer place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,.5)]">
          <WhatsApp className="size-7" />
        </m.a>
      )}
    </AnimatePresence>
  );
}
