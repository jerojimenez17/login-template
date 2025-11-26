"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "../ui/button";

interface props {
  href: string;
  label: string;
}

export const BackButton = ({ href, label }: props) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full"
    >
      <Button
        variant="link"
        className="font-normal w-full text-muted-foreground hover:text-foreground transition-colors duration-200"
        size="sm"
        asChild
      >
        <Link href={href}>{label}</Link>
      </Button>
    </motion.div>
  );
};
