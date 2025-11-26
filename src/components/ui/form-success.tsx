"use client";

import { motion } from "framer-motion";
import { CheckCircledIcon } from "@radix-ui/react-icons";

interface FormSuccessProps {
  message?: string;
}

export const FormSuccess = ({ message }: FormSuccessProps) => {
  if (!message) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.2, type: "spring", stiffness: 300 }}
      className="bg-emerald-500/15 border border-emerald-500/20 p-3 rounded-md flex items-center gap-x-2 text-sm text-emerald-600 dark:text-emerald-400 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 300 }}
      >
        <CheckCircledIcon className="h-4 w-4 flex-shrink-0" />
      </motion.div>
      <p className="font-medium">{message}</p>
    </motion.div>
  );
};
