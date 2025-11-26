"use client";

import { motion } from "framer-motion";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";

interface FormErrorProps {
  message?: string;
}

export const FormError = ({ message }: FormErrorProps) => {
  if (!message) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.2, type: "spring", stiffness: 300 }}
      className="bg-destructive/15 border border-destructive/20 p-3 rounded-md flex items-center gap-x-2 text-sm text-destructive backdrop-blur-sm"
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <ExclamationTriangleIcon className="h-4 w-4 flex-shrink-0" />
      </motion.div>
      <p className="font-medium">{message}</p>
    </motion.div>
  );
};
