"use client";

import { motion, useReducedMotion } from "motion/react";

// Remonté à chaque navigation → transition d'entrée de page.
// Enter-only : les animations de sortie en App Router demandent des hacks fragiles.
export default function Template({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
