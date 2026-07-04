"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  onClick,
  className,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-body font-medium tracking-wide transition-colors";

  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-lg",
  };

  const variants = {
    primary:
      "bg-gold text-dark hover:bg-[#C5A031]",
    outline:
      "border-2 border-white text-white hover:bg-white hover:text-dark",
    ghost:
      "text-dark hover:text-gold",
  };

  const Component = href ? "a" : "button";

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="inline-block"
    >
      <Component
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={cn(base, sizes[size], variants[variant], className)}
      >
        {children}
      </Component>
    </motion.div>
  );
}
