"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
  Globe,
  Cpu,
  Database,
  Zap,
  ShieldCheck,
  Server,
  MapPin,
  Github,
  Linkedin,
  Mail,
  User,
  Box,
} from "lucide-react";
import { Profile, Project } from "@/lib/cms/types";
import { HeroAmbientFieldCanvas } from "@/components/three/HeroAmbientFieldCanvas";
import { InteractiveSystemCoreCanvas } from "@/components/three/InteractiveSystemCoreCanvas";

interface HeroProps {
  profile: Profile;
  featuredProjects?: Project[];
}

type StudioView = "profile" | "3d_core" | "architecture" | "spec_sheet";

export function Hero({ profile, featuredProjects = [] }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeStudioView, setActiveStudioView] =
    useState<StudioView>("profile");
  const [activeArchLayer, setActiveArchLayer] = useState<number>(0);

  // Smooth 3D perspective pointer tilt for the Studio Card (only outside interactive OrbitControls mode)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 160, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 160, damping: 24 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6.5, 6.5]);
  const glareBackground = useTransform(
    [springX, springY],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${Math.round((x + 0.5) * 100)}% ${Math.round((y + 0.5) * 100)}%, rgba(56, 189, 248, 0.16), transparent 60%)`,
  );
  const [cardHovered, setCardHovered] = useState(false);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || activeStudioView === "3d_core") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardPointerLeave = () => {
    setCardHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: 0.04,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const archLayers = [
    {
      title: "01 · Client & Presentation Layer",
      tech: "Next.js 15 App Router • React 19 • Tailwind CSS • Motion",
      role: "Server Components with zero-bundle client-side streaming, optimistic state transitions, and responsive sub-second paint times.",
      latency: "< 45ms Hydration",
      icon: Layers,
    },
    {
      title: "02 · Edge & Security Gateway",
      tech: "Edge Middleware • JWT Authentication • Multi-Tenant RBAC",
      role: "Strict route protection, session token rotation, request rate-limiting, and tenant schema resolution at edge.",
      latency: "< 15ms TTFB",
      icon: ShieldCheck,
    },
    {
      title: "03 · Application & Service Layer",
      tech: "Node.js • NestJS • REST APIs • WebSocket Event Streams",
      role: "Decoupled domain services, transactional business logic, automated batch reporting, and WebSocket live sync.",
      latency: "< 60ms Endpoint p95",
      icon: Server,
    },
    {
      title: "04 · Persistence & Storage Engine",
      tech: "PostgreSQL • Prisma / Drizzle ORM • Redis Cache • Cloudinary",
      role: "ACID-compliant relational models, distributed Redis session locks, and cloud asset pipeline with automated optimization.",
      latency: "< 5ms Cached Reads",
      icon: Database,
    },
  ];

  const engineerImage = profile.aboutImageUrl || profile.avatarUrl;

  const studioTabs: {
    id: StudioView;
    label: string;
    icon?: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "profile", label: "Portrait" },
    { id: "3d_core", label: "3D Core", icon: Box },
    { id: "architecture", label: "Arch" },
    { id: "spec_sheet", label: "Standards" },
  ];

  return (
    <section
      id="hero-section"
      className="relative min-h-[90vh] flex flex-col justify-center bg-background text-foreground pt-28 pb-16 lg:pt-32 lg:pb-24 border-b border-border overflow-hidden transition-colors duration-300"
    >
      {/* Full-Hero Interactive Three.js WebGL Field & Kinetic Architectural Sculpture */}
      <HeroAmbientFieldCanvas className="absolute inset-0 z-0" />

      {/* Subtle readability gradient vignette keeping 3D WebGL geometry vivid without backdrop-filter */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/55 pointer-events-none z-[1]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
        >
          {/* Left Column: Personal Narrative & Senior Engineering Identity */}
          <div className="lg:col-span-7 space-y-7">
            {/* Authentic Identity Status Bar */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3"
            >
              {/* Profile Avatar & Identity */}
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface border border-border shadow-xs">
                {engineerImage ? (
                  <div className="relative w-6 h-6 rounded-full overflow-hidden border border-border shrink-0">
                    <Image
                      src={engineerImage}
                      alt={profile.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ) : (
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px] font-bold">
                    MM
                  </span>
                )}
                <span className="text-xs font-semibold text-foreground">
                  {profile.name}
                </span>
                <span className="text-foreground-subtle text-xs">•</span>
                <span className="text-xs font-mono text-foreground-muted">
                  Senior Frontend & Full-Stack
                </span>
              </div>

              {/* Status Badge */}
              <div
                id="hero-availability-tag"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-foreground shadow-xs"
              >
                <span className="inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                <span className="text-foreground font-medium">
                  {profile.availabilityStatus || "Available for Hire"}
                </span>
              </div>

              {/* Location Badge */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-subtle border border-border text-xs font-mono text-foreground-muted">
                <Globe className="w-3.5 h-3.5 text-primary" />
                <span>Dhaka (UTC+6)</span>
              </div>
            </motion.div>

            {/* Display Headline */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-foreground leading-[1.12] sm:leading-[1.08]">
                Crafting resilient web architectures and high-precision user
                interfaces.
              </h1>
            </motion.div>

            {/* Narrative Positioning Statement */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-foreground-muted max-w-xl leading-relaxed font-normal"
            >
              Over 3+ years of production software engineering specializing in{" "}
              <strong className="text-foreground font-semibold">
                React, Next.js 15, TypeScript
              </strong>
              , and distributed full-stack systems. Lead contributor on
              enterprise ERPs, multi-tenant portals, and high-performance client
              applications.
            </motion.p>

            {/* Direct Action Navigation */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <Link
                href="/work"
                id="hero-explore-work-btn"
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-mono font-bold tracking-tight transition-transform duration-200 shadow-sm cursor-pointer hover:-translate-y-0.5 active:scale-98 w-full sm:w-auto"
              >
                <span>
                  EXPLORE WORK (
                  {featuredProjects.length > 0 ? featuredProjects.length : 20}+)
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>

              {profile.resumeUrl ? (
                <Link
                  href={profile.resumeUrl}
                  target="_blank"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface hover:bg-surface-subtle border border-border text-foreground text-xs font-mono font-semibold tracking-tight transition-all duration-200 shadow-xs hover:-translate-y-0.5 active:scale-98 flex-1 sm:flex-initial"
                >
                  <FileText className="w-4 h-4 text-primary" />
                  <span>RESUME / CV</span>
                </Link>
              ) : (
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface hover:bg-surface-subtle border border-border text-foreground text-xs font-mono font-semibold tracking-tight transition-all duration-200 shadow-xs hover:-translate-y-0.5 active:scale-98 flex-1 sm:flex-initial"
                >
                  <FileText className="w-4 h-4 text-primary" />
                  <span>ABOUT & BIO</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() =>
                  setActiveStudioView((v) =>
                    v === "3d_core" ? "profile" : "3d_core",
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface hover:bg-surface-subtle border border-border text-foreground text-xs font-mono font-semibold transition-all duration-200 shadow-xs hover:-translate-y-0.5 active:scale-98 cursor-pointer flex-1 sm:flex-initial"
              >
                <Box className="w-4 h-4 text-sky-500" />
                <span>
                  {activeStudioView === "3d_core"
                    ? "VIEW PORTRAIT"
                    : "INTERACTIVE 3D"}
                </span>
              </button>
            </motion.div>

            {/* Real Production Metrics Strip */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-6 border-t border-border"
            >
              {[
                {
                  value: "3+ Yrs",
                  label: "Production",
                  icon: Zap,
                  iconClass: "text-amber-500",
                },
                {
                  value: "350+",
                  label: "APIs Connected",
                  icon: Cpu,
                  iconClass: "text-sky-500",
                },
                {
                  value: "20+",
                  label: "Live Systems",
                  icon: Layers,
                  iconClass: "text-indigo-500",
                },
                {
                  value: "Strict",
                  label: "Zero Any",
                  icon: CheckCircle2,
                  iconClass: "text-emerald-500",
                  valueClass: "text-emerald-600 dark:text-emerald-400",
                },
              ].map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="p-3 rounded-xl bg-surface border border-border transition-colors shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`text-lg sm:text-xl font-bold font-mono ${stat.valueClass || "text-foreground"}`}
                      >
                        {stat.value}
                      </div>
                      <StatIcon className={`w-3.5 h-3.5 ${stat.iconClass}`} />
                    </div>
                    <div className="text-[11px] font-mono text-foreground-muted mt-0.5">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Studio & Engineer Profile */}
          <div className="lg:col-span-5 relative [perspective:1200px]">
            <motion.div
              variants={itemVariants}
              onPointerEnter={() => setCardHovered(true)}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              style={
                shouldReduceMotion || activeStudioView === "3d_core"
                  ? undefined
                  : { rotateX, rotateY, transformStyle: "preserve-3d" }
              }
              className="relative rounded-2xl border border-border bg-surface shadow-xl overflow-hidden transition-shadow duration-300"
            >
              {/* Dynamic Specular Sheen over Studio Card */}
              {!shouldReduceMotion && activeStudioView !== "3d_core" && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                  style={{
                    background: glareBackground,
                    opacity: cardHovered ? 1 : 0,
                  }}
                />
              )}
              {/* Studio Header Bar & Navigation Modes */}
              <div className="px-4 sm:px-5 py-3.5 border-b border-border bg-surface-subtle/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-xs font-mono font-bold tracking-tight text-foreground truncate">
                    ENGINEER STUDIO
                  </span>
                </div>

                {/* View Switcher Tabs with Motion layoutId indicator */}
                <div className="flex items-center gap-1 p-1 rounded-lg bg-surface border border-border text-[11px] font-mono shrink-0">
                  {studioTabs.map((tab) => {
                    const isActive = activeStudioView === tab.id;
                    const TabIcon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveStudioView(tab.id)}
                        className={`relative px-2 sm:px-2.5 py-1 rounded-md transition-colors cursor-pointer inline-flex items-center gap-1 ${
                          isActive
                            ? "text-white dark:text-neutral-950 font-bold"
                            : "text-foreground-muted hover:text-foreground"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="heroStudioActiveTab"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-md bg-neutral-900 dark:bg-white shadow-2xs"
                          />
                        )}
                        {TabIcon && (
                          <TabIcon className="relative z-10 w-3 h-3" />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {/* View 1: Lead Engineer Portrait & Identity */}
                {activeStudioView === "profile" && (
                  <motion.div
                    key="studio-profile"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="p-5 space-y-4"
                  >
                    {/* Portrait Card with layered 3D parallax elevation */}
                    <div
                      className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-xl overflow-hidden border border-border bg-surface-subtle group"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      {engineerImage ? (
                        <Image
                          src={engineerImage}
                          alt={profile.name}
                          fill
                          className="object-cover object-top group-hover:scale-103 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                          priority
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-surface-subtle text-foreground-muted">
                          <User className="w-16 h-16 text-foreground-subtle mb-2" />
                          <span className="font-mono text-xs">
                            {profile.name}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                      {/* Top Left: Active Status Tag (elevated in 3D Z-space) */}
                      <div
                        className="absolute top-3 left-3"
                        style={{ transform: "translateZ(24px)" }}
                      >
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-950/90 border border-white/15 text-white text-[11px] font-mono shadow-md">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span>
                            {profile.availabilityStatus || "Available for Hire"}
                          </span>
                        </span>
                      </div>

                      {/* Top Right: Location Tag (elevated in 3D Z-space) */}
                      <div
                        className="absolute top-3 right-3"
                        style={{ transform: "translateZ(24px)" }}
                      >
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-neutral-950/90 border border-white/15 text-slate-200 text-[11px] font-mono shadow-md">
                          <MapPin className="w-3 h-3 text-sky-400" />
                          <span>Dhaka, BD</span>
                        </span>
                      </div>

                      {/* Bottom Overlay: Identity & Senior Title (elevated in 3D Z-space) */}
                      <div
                        className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2"
                        style={{ transform: "translateZ(28px)" }}
                      >
                        <div className="space-y-0.5">
                          <div className="text-white text-base font-bold tracking-tight">
                            {profile.name}
                          </div>
                          <div className="text-slate-300 text-xs font-mono">
                            Senior Frontend & Full-Stack Architect
                          </div>
                        </div>

                        {/* Quick Social Links */}
                        <div className="flex items-center gap-1.5">
                          {profile.github && (
                            <a
                              href={profile.github}
                              target="_blank"
                              rel="noreferrer"
                              title="GitHub"
                              className="p-1.5 rounded-lg bg-neutral-950/85 hover:bg-neutral-900 text-white border border-white/20 transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {profile.linkedin && (
                            <a
                              href={profile.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              title="LinkedIn"
                              className="p-1.5 rounded-lg bg-neutral-950/85 hover:bg-neutral-900 text-white border border-white/20 transition-colors"
                            >
                              <Linkedin className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {profile.email && (
                            <a
                              href={`mailto:${profile.email}`}
                              title="Direct Email"
                              className="p-1.5 rounded-lg bg-neutral-950/85 hover:bg-neutral-900 text-white border border-white/20 transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Bio & Narrative Summary */}
                    <div className="space-y-1.5">
                      <p className="text-xs text-foreground-muted leading-relaxed">
                        {profile.shortBio ||
                          "Specializing in React, Next.js 15, TypeScript, and distributed Node.js backends. Delivering resilient web architectures and high-precision user interfaces."}
                      </p>
                    </div>

                    {/* Signature Technical Stack */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[10px] font-mono text-foreground-subtle uppercase tracking-wider font-semibold">
                        Core Engineering Arsenal
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "Next.js 15",
                          "React 19",
                          "TypeScript",
                          "Node.js",
                          "NestJS",
                          "PostgreSQL",
                          "Tailwind CSS",
                          "Three.js",
                        ].map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-surface-subtle border border-border text-[10px] font-mono text-foreground-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Deep Dive Link */}
                    <div className="pt-3 border-t border-border flex items-center justify-between">
                      <Link
                        href="/about"
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-primary hover:underline"
                      >
                        <span>Read Engineering Bio & Philosophy</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] font-mono text-foreground-subtle">
                        3+ Years Production
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* View 2: Interactive 3D System Architecture Engine */}
                {activeStudioView === "3d_core" && (
                  <motion.div
                    key="studio-3d-core"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="p-5 space-y-3"
                  >
                    <InteractiveSystemCoreCanvas />
                  </motion.div>
                )}

                {/* View 3: Interactive System Architecture Blueprint */}
                {activeStudioView === "architecture" && (
                  <motion.div
                    key="studio-architecture"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="p-5 space-y-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-mono font-bold text-foreground flex items-center justify-between">
                        <span>SYSTEM TOPOLOGY & PIPELINE</span>
                        <span className="text-[10px] text-primary">
                          Click layer to inspect
                        </span>
                      </div>
                      <p className="text-[11px] text-foreground-muted">
                        Production architectural pattern utilized across
                        enterprise ERPs and scalable client platforms.
                      </p>
                    </div>

                    <div className="space-y-2">
                      {archLayers.map((layer, idx) => {
                        const Icon = layer.icon;
                        const isSelected = activeArchLayer === idx;
                        return (
                          <div
                            key={`layer-${idx}`}
                            onClick={() => setActiveArchLayer(idx)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-surface-subtle border-primary shadow-xs"
                                : "bg-surface hover:bg-surface-subtle/60 border-border"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Icon
                                  className={`w-3.5 h-3.5 ${isSelected ? "text-primary" : "text-foreground-muted"}`}
                                />
                                <span
                                  className={`text-xs font-mono font-bold ${isSelected ? "text-foreground" : "text-foreground-muted"}`}
                                >
                                  {layer.title}
                                </span>
                              </div>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-foreground-muted">
                                {layer.latency}
                              </span>
                            </div>

                            <div className="text-[11px] font-mono text-foreground-muted mt-1.5 pl-5.5">
                              {layer.tech}
                            </div>

                            {isSelected && (
                              <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-xs text-foreground mt-2 pl-5.5 pt-2 border-t border-border/60 leading-relaxed"
                              >
                                {layer.role}
                              </motion.p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* View 4: Technical Spec Sheet & Production Standards */}
                {activeStudioView === "spec_sheet" && (
                  <motion.div
                    key="studio-spec"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="p-5 space-y-4 font-mono text-xs"
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-foreground">
                        ENGINEERING SPECIFICATION SHEET
                      </div>
                      <p className="text-[11px] text-foreground-muted">
                        Core development standards enforced across production
                        deliverables.
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="p-3 rounded-xl bg-surface-subtle border border-border space-y-1">
                        <div className="text-[11px] text-foreground-subtle flex items-center justify-between">
                          <span>TYPE SAFETY</span>
                          <span className="text-emerald-500 font-bold">
                            100% STRICT
                          </span>
                        </div>
                        <div className="text-foreground font-semibold">
                          Strict Null Checks & Zero Any Policy
                        </div>
                        <p className="text-[11px] text-foreground-muted">
                          All modules typed with comprehensive interfaces and
                          generic constraints.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-surface-subtle border border-border space-y-1">
                        <div className="text-[11px] text-foreground-subtle flex items-center justify-between">
                          <span>CORE WEB VITALS</span>
                          <span className="text-primary font-bold">
                            &lt; 100ms LCP
                          </span>
                        </div>
                        <div className="text-foreground font-semibold">
                          Edge Caching & Streaming SSR
                        </div>
                        <p className="text-[11px] text-foreground-muted">
                          Optimized bundle splitting, dynamic font loading, and
                          responsive Next.js Image caching.
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-surface-subtle border border-border space-y-1">
                        <div className="text-[11px] text-foreground-subtle flex items-center justify-between">
                          <span>ENTERPRISE ISOLATION</span>
                          <span className="text-indigo-500 font-bold">
                            RBAC + MULTI-TENANCY
                          </span>
                        </div>
                        <div className="text-foreground font-semibold">
                          Granular Role Validation Matrices
                        </div>
                        <p className="text-[11px] text-foreground-muted">
                          Super Admin, Organization, Staff, and Client
                          hierarchical access controls.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
