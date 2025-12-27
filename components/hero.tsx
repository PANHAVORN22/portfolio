"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.25, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-secondary/20 blur-[100px] rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Badge
            variant="outline"
            className="mb-6 px-4 py-1.5 border-primary/20 bg-primary/5 text-primary rounded-full backdrop-blur-sm"
          >
            <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Portfolio 2025
            </span>
          </Badge>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground via-foreground/90 to-foreground/70">
            Hi, I&apos;m Panhavorn <br className="hidden md:block" />
            <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-secondary">
              Software Engineer
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed text-balance">
            I build web apps and UIs. Here are a few things I’ve worked on and
            what I’m currently learning.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              size="lg"
              className="rounded-full px-8 h-12 text-base font-semibold group shadow-lg shadow-primary/20"
              asChild
            >
              <a href="#demo">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 h-12 text-base font-semibold backdrop-blur-sm border-border bg-transparent"
              asChild
            >
              <a href="#about">
                <PlayCircle className="mr-2 h-5 w-5" />
                About Me
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Dashboard Preview / Visual Component */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="mx-auto text-xs font-mono text-muted-foreground opacity-60">
                panhavorn.dev
              </div>
            </div>
            <div className="p-1 sm:p-2">
              <img
                src="/modern-software-dashboard-interface-with-dark-them.jpg"
                alt="Portfolio Preview"
                className="w-full h-auto rounded-lg shadow-inner"
              />
            </div>
          </div>

          {/* Floating elements */}
          <div className="absolute -top-6 -right-6 hidden lg:block">
            <div className="p-4 rounded-xl bg-card border border-border shadow-xl backdrop-blur-md animate-bounce duration-[3000ms]">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center">
                  <ChevronRight className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">
                    Build Status
                  </div>
                  <div className="text-sm font-bold text-foreground">
                    Passing
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
