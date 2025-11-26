"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeaderProps {
  label: string;
}

export const Header = ({ label }: HeaderProps) => {
  return (
    <div className="w-full flex flex-col gap-y-4 items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
      >
        {label === "Stock" ? (
          <h1 className="text-3xl font-semibold">🛍️ Nuevo Producto</h1>
        ) : (
          <h1
            className={cn(
              "text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent"
            )}
          >
            🔐 Autenticación
          </h1>
        )}
      </motion.div>
      {label !== "Stock" && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-muted-foreground text-sm font-medium"
        >
          {label}
        </motion.p>
      )}
    </div>
  );
};
