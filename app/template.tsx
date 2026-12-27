"use client";
import { motion } from "framer-motion";
import { useEffect } from "react";

// False on the server and for the first page a visitor opens. That page must be
// visible in the HTML: starting it at opacity 0 hides it until the scripts run.
let hasLoaded = false;

// Re-mounts on every navigation, giving each route after the first a soft fade-in.
// Opacity only: a transform or filter here would break the fixed navbar.
export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    hasLoaded = true;
  }, []);

  return (
    <motion.div
      initial={hasLoaded ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
