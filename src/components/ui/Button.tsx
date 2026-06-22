"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";
import { cn, getWhatsAppUrl } from "@/lib/utils";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
}

export default function Button({
  href,
  onClick,
  children,
  variant = "primary",
  className,
  external,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent-orange to-accent-magenta text-white hover:shadow-lg hover:shadow-accent-orange/25 hover:scale-[1.02]",
    secondary:
      "glass text-white hover:bg-white/10 hover:border-white/20",
    ghost: "text-white/80 hover:text-white hover:bg-white/5",
  };

  const classes = cn(baseStyles, variants[variant], className);

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
    >
      {children}
    </motion.button>
  );
}

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  className?: string;
}

export function WhatsAppButton({
  message = WHATSAPP_DEFAULT_MESSAGE,
  label = "Inquire on WhatsApp",
  className,
}: WhatsAppButtonProps) {
  return (
    <Button
      href={getWhatsAppUrl(message)}
      external
      className={cn("gap-2.5", className)}
    >
      <FaWhatsapp size={18} />
      {label}
    </Button>
  );
}
