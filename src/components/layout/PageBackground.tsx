"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { getPageConfig } from "@/lib/site-config";

export default function PageBackground() {
  const pathname = usePathname();
  const config = getPageConfig(pathname);
  const bgUrl = `/images/backgrounds/${config.backgroundImage}`;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={bgUrl}
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgUrl})` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-black/25" />
      </motion.div>
    </AnimatePresence>
  );
}
