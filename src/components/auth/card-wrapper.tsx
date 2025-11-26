"use client";

import { motion } from "framer-motion";
import { CardHeader, Card, CardContent, CardFooter } from "../ui/card";
import { Header } from "../ui/header";
import { BackButton } from "./back-button";
import { Social } from "./social";

interface CardWrapperProps {
  children: React.ReactNode;
  headerLabel: string;
  backButtonLabel: string;
  backButtonHref: string;
  showSocial?: boolean;
}

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
    },
  },
};

export const CardWrapper = ({
  children,
  headerLabel,
  backButtonLabel,
  backButtonHref,
  showSocial,
}: CardWrapperProps) => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      <Card className="w-full shadow-xl border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <CardHeader>
          <motion.div variants={itemVariants}>
            <Header label={headerLabel} />
          </motion.div>
        </CardHeader>
        <CardContent>
          <motion.div variants={itemVariants}>{children}</motion.div>
        </CardContent>
        {showSocial && (
          <CardFooter className="flex-col space-y-4">
            <motion.div
              variants={itemVariants}
              className="flex items-center w-full gap-2"
            >
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
              <span className="text-xs text-muted-foreground">o continúa con</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            </motion.div>
            <motion.div variants={itemVariants} className="w-full">
              <Social />
            </motion.div>
          </CardFooter>
        )}
        <CardFooter>
          <motion.div variants={itemVariants} className="w-full">
            <BackButton href={backButtonHref} label={backButtonLabel} />
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
