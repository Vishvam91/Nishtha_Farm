"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className,
  hover = true,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, borderColor: "rgba(247, 148, 29, 0.3)" } : undefined}
      transition={{ duration: 0.3 }}
      className={cn(
        "glass rounded-2xl p-6 md:p-8",
        hover && "transition-shadow hover:shadow-xl hover:shadow-accent-orange/5",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

interface PlaceholderImageProps {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
}

/** Renders images with lazy loading by default */
export function OptimizedImage({
  src,
  alt,
  className,
  fill,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: PlaceholderImageProps) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={600}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      className={className}
    />
  );
}
