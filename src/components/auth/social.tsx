"use client";

import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { Button } from "../ui/button";
import { signIn } from "next-auth/react";
import { DEFAULT_LOGIN_REDIRECT } from "../../../routes";

export const Social = () => {
  const onClick = (provider: "google" | "github" | "facebook") => {
    signIn(provider, {
      callbackUrl: DEFAULT_LOGIN_REDIRECT,
    });
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.2,
        type: "spring",
        stiffness: 400,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <div className="flex items-center justify-center w-full gap-x-2 sm:gap-x-3">
      <motion.div
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        className="flex-1 min-w-0"
      >
        <Button
          size="default"
          className="w-full transition-all duration-200 hover:shadow-md justify-center sm:justify-start"
          variant="outline"
          onClick={() => onClick("google")}
        >
          <FcGoogle className="h-5 w-5 sm:mr-2 flex-shrink-0" />
          <span className="hidden sm:inline text-xs sm:text-sm">Google</span>
        </Button>
      </motion.div>
      <motion.div
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        className="flex-1 min-w-0"
      >
        <Button
          size="default"
          className="w-full transition-all duration-200 hover:shadow-md justify-center sm:justify-start"
          variant="outline"
          onClick={() => onClick("github")}
        >
          <FaGithub className="h-5 w-5 sm:mr-2 flex-shrink-0" />
          <span className="hidden sm:inline text-xs sm:text-sm">GitHub</span>
        </Button>
      </motion.div>
      <motion.div
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        className="flex-1 min-w-0"
      >
        <Button
          size="default"
          className="w-full transition-all duration-200 hover:shadow-md justify-center sm:justify-start"
          variant="outline"
          onClick={() => onClick("facebook")}
        >
          <FaFacebook className="h-5 w-5 sm:mr-2 flex-shrink-0 text-blue-600" />
          <span className="hidden sm:inline text-xs sm:text-sm">Facebook</span>
        </Button>
      </motion.div>
    </div>
  );
};
