"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden border-b">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background" />
      <div className="container relative z-10 px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Discover Your
          <br />
          <span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
            Next Obsession
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          Track, review, and explore Manga, Manhwa, Manhua, Webtoons, and
          Western Comics. Your universe of stories awaits.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <Link href="/explore">
            <Button size="lg" className="text-base">
              Start Exploring
            </Button>
          </Link>
          <Link href="/explore?sort=rating">
            <Button variant="outline" size="lg" className="text-base">
              Top Rated
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
