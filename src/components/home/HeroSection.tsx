"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HiArrowDown } from "react-icons/hi";
import Button from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/constants";

interface HeroSectionProps {
  heroVideoSrc: string;
  heroVideoPoster: string;
}

export default function HeroSection({ heroVideoSrc, heroVideoPoster }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(logoRef.current, {
        scale: 0.6,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.4)",
      })
        .from(
          titleRef.current,
          { y: 60, opacity: 0, duration: 1 },
          "-=0.6"
        )
        .from(
          subtitleRef.current,
          { y: 40, opacity: 0, duration: 0.8 },
          "-=0.5"
        )
        .from(
          ctaRef.current,
          { y: 30, opacity: 0, duration: 0.8 },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroVideoPoster}
          className="h-full w-full object-cover"
        >
          <source src={heroVideoSrc} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        <div className="absolute inset-0 bg-nature-gradient opacity-60" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center md:px-12">
        <div ref={logoRef} className="mb-8 flex justify-center">
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/images/logo.png"
              alt={`${SITE_CONFIG.name} Logo`}
              width={160}
              height={160}
              className="h-28 w-28 drop-shadow-2xl md:h-40 md:w-40"
              priority
            />
          </motion.div>
        </div>

        <h1
          ref={titleRef}
          className="font-[family-name:var(--font-cormorant)] text-5xl font-light leading-[1.1] tracking-tight text-white md:text-7xl lg:text-8xl"
        >
          Where Devotion
          <br />
          <span className="text-gradient">Meets the Earth</span>
        </h1>

        <p
          ref={subtitleRef}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-xl"
        >
          {SITE_CONFIG.tagline}. Premium organic dragon fruit, Kesar mango, and
          nursery plants from the Patel family farm in Gujarat.
        </p>

        <div
          ref={ctaRef}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="/products">Explore Products</Button>
          <Button href="/about" variant="secondary">
            Our Story
          </Button>
        </div>
      </div>

      <Link
        href="#highlights"
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-white/50 transition-colors hover:text-white"
        aria-label="Scroll to highlights"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <HiArrowDown size={28} />
        </motion.div>
      </Link>
    </section>
  );
}
