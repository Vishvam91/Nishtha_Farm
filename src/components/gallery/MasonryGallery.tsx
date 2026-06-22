"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiChevronLeft, HiChevronRight, HiPlay } from "react-icons/hi";
import { OptimizedImage } from "@/components/ui/GlassCard";
import type { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

function getPreviewSrc(item: GalleryItem) {
  return item.type === "video" ? item.poster ?? "/images/logo.png" : item.src;
}

interface LightboxProps {
  items: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
}

export default function Lightbox({ items, initialIndex, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const item = items[currentIndex];

  const goNext = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goNext, goPrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close lightbox"
        className="absolute right-4 top-4 z-10 rounded-full p-2 text-white/70 transition-colors hover:text-white md:right-8 md:top-8"
        onClick={onClose}
      >
        <HiX size={28} />
      </button>

      <button
        type="button"
        aria-label="Previous"
        className="absolute left-2 z-10 rounded-full p-3 text-white/70 transition-colors hover:text-white md:left-6"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
      >
        <HiChevronLeft size={32} />
      </button>

      <button
        type="button"
        aria-label="Next"
        className="absolute right-2 z-10 rounded-full p-3 text-white/70 transition-colors hover:text-white md:right-6"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
      >
        <HiChevronRight size={32} />
      </button>

      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {item.type === "video" ? (
            <video
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              className="max-h-[85vh] w-full rounded-2xl"
            >
              {/* PLACEHOLDER: Replace with actual gallery video */}
              Your browser does not support video playback.
            </video>
          ) : (
            <div className="relative max-h-[85vh]">
              <OptimizedImage
                src={item.src}
                alt={item.alt}
                className="max-h-[85vh] w-auto rounded-2xl object-contain"
              />
            </div>
          )}
          <p className="mt-4 text-center text-sm text-white/60">{item.alt}</p>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

interface MasonryGalleryProps {
  items: GalleryItem[];
}

export function MasonryGallery({ items }: MasonryGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="masonry-grid">
        {items.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              "masonry-item group relative w-full overflow-hidden rounded-2xl",
              item.span === "tall" && "aspect-[3/4]",
              item.span === "wide" && "aspect-[16/9]",
              !item.span || item.span === "normal" ? "aspect-[4/3]" : ""
            )}
            onClick={() => setLightboxIndex(index)}
          >
            <OptimizedImage
              src={getPreviewSrc(item)}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
            {item.type === "video" && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                  <HiPlay className="text-white" size={24} />
                </div>
              </div>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            items={items}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
