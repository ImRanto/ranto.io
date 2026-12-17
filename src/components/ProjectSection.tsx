"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ExternalLink,
  Github,
  FolderCode,
  Layers,
  Smartphone,
  Fingerprint,
  ShieldCheck,
  BarChart3,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  KeyRound,
  FileText,
  Wallet,
  LayoutDashboard,
} from "lucide-react";

type Project = {
  id: number;
  titleKey: string;
  descriptionKey: string;
  image: string;
  tags: string[];
  category: "frontend" | "backend" | "fullstack" | "data" | "mobile" | "all";
  categories?: Array<"frontend" | "backend" | "fullstack" | "data" | "mobile" | "all">;
  liveUrl: string;
  githubUrl: string;
  isMobile?: boolean;
  mobileScreenshots?: string[];
};

const projects: Project[] = [
  {
    id: 8,
    titleKey: "items.netservice.title",
    descriptionKey: "items.netservice.description",
    image: "https://i.postimg.cc/Y0Ps9vjv/NS-(2).jpg",
    tags: ["React Native", "Next.js", "Node.js", "Express", "PostgreSQL", "WebSocket"],
    category: "mobile",
    categories: ["mobile", "fullstack"],
    liveUrl: "https://netserviceapp.com",
    githubUrl: "#",
    isMobile: true,
    mobileScreenshots: [
      "https://i.postimg.cc/NFKdWQbh/Apercu-APK-1.jpg",
      "https://i.postimg.cc/Bn9mV9KN/Apercu-APK-2.jpg",
      "https://i.postimg.cc/GmFX07PG/Apercu-APK-3.jpg",
      "https://i.postimg.cc/9MMb7c6q/Apercu-APK-4.jpg",
    ],
  },
  {
    id: 2,
    titleKey: "items.ia.title",
    descriptionKey: "items.ia.description",
    image: "https://iili.io/Fmz4Ziv.png",
    tags: ["Next.js", "TypeScript", "OpenAI", "Python"],
    category: "frontend",
    liveUrl: "https://hiu-2025-bisounours.vercel.app",
    githubUrl: "#",
  },
  {
    id: 3,
    titleKey: "items.tapakila.title",
    descriptionKey: "items.tapakila.description",
    image: "https://iili.io/FmI9Kuf.png",
    tags: ["Next.js", "Spring Boot", "PostgreSQL"],
    category: "fullstack",
    liveUrl: "#",
    githubUrl: "https://github.com/ImRanto/Event-Manager-App",
  },
  {
    id: 4,
    titleKey: "items.meteo.title",
    descriptionKey: "items.meteo.description",
    image: "https://iili.io/FmxQjv2.png",
    tags: ["Airflow", "Python", "Power BI"],
    category: "data",
    liveUrl: "#",
    githubUrl: "https://github.com/ImRanto/meteo_project",
  },
  {
    id: 5,
    titleKey: "items.cycleflow.title",
    descriptionKey: "items.cycleflow.description",
    image: "https://i.postimg.cc/9fmLtd6G/cycle-nao.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "frontend",
    liveUrl: "https://cycle-nao.vercel.app/",
    githubUrl: "https://github.com/ImRanto/cycle-nao",
  },
    {
    id: 7,
    titleKey: "items.skanova.title",
    descriptionKey: "items.skanova.description",
    image: "https://i.postimg.cc/qqsK5Ynx/skanova.png",
    tags: ["Kotlin", "Vite", "Tailwind CSS"],
    category: "fullstack",
    liveUrl: "https://skanova.vercel.app",
    githubUrl: "https://github.com/ImRanto/Skanova-web",
  },
  {
    id: 9,
    titleKey: "items.fidio.title",
    descriptionKey: "items.fidio.description",
    image: "https://iili.io/BmmtSSI.jpg",
    tags: ["React Native", "Spring Boot", "WebSocket"],
    category: "mobile",
    liveUrl: "#",
    githubUrl: "#",
    isMobile: true,
    mobileScreenshots: [
      "https://iili.io/BmmtSSI.jpg",
      "https://iili.io/Bmp29b2.jpg",
      "https://iili.io/Bmp9jtt.jpg",
      "https://iili.io/BmpJWQt.jpg",
    ],
  },
  {
    id: 10,
    titleKey: "items.genereo.title",
    descriptionKey: "items.genereo.description",
    image: "https://i.postimg.cc/nLtDLgr3/genereo.png",
    tags: ["React", "Vite", "Tailwind CSS"],
    category: "fullstack",
    liveUrl: "https://genereo.vercel.app",
    githubUrl: "https://github.com/ImRanto/genereo",
  }
];

const getTagStyle = (tag: string) => {
  const styles: Record<string, string> = {
    React: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    "React Native": "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    TypeScript: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    "Next.js": "bg-slate-500/10 text-slate-600 dark:text-slate-300",
    "Spring Boot": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    Python: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
    "Tailwind CSS": "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    "Node.js": "bg-green-500/10 text-green-600 dark:text-green-400",
    Express: "bg-slate-500/10 text-slate-600 dark:text-slate-300",
    PostgreSQL: "bg-blue-700/10 text-blue-700 dark:text-blue-400",
    OpenAI: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    Airflow: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    Vite: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    Java: "bg-red-500/10 text-red-600 dark:text-red-400",
    "Power BI": "bg-yellow-700/10 text-yellow-800 dark:text-yellow-400",
    WebSocket: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  };
  return (
    styles[tag] ||
    "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
  );
};

/* ─────────────────────────────────────────
   Mobile Project Card
───────────────────────────────────────── */
const MobileProjectCard = ({ project, t }: { project: Project; t: (key: string) => string }) => {
  const [activeScreen, setActiveScreen] = useState(0);
  const screens = project.mobileScreenshots ?? [];
  const projectRoot = project.titleKey.replace(".title", "");
  const isNetService = project.titleKey.includes("netservice");
  const accent = isNetService
    ? {
        badge: "border-[#0056b3]/20 dark:border-[#0056b3]/60 bg-[#0056b3]/5 dark:bg-[#0056b3]/20 text-[#0056b3] dark:text-[#5aa6ff]",
        title: "text-[#0056b3] dark:text-[#5aa6ff]",
        iconWrap: "bg-[#0056b3]/10",
        icon: "text-[#0056b3]",
        button: "bg-[#0056b3] hover:bg-[#004a9e] shadow-sm shadow-[#0056b3]/20 dark:shadow-none",
        gradient: "from-[#0056b3] via-[#0056b3] to-[#00b894]",
        selector: "bg-white text-[#0056b3] shadow-sm",
        placeholderTop: "bg-gradient-to-br from-[#0056b3] to-[#00b894]",
        featureHover: "hover:border-[#0056b3]/30 dark:hover:border-[#5aa6ff]/40",
      }
    : {
        badge: "border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-red-500 dark:text-red-400",
        title: "text-red-500 dark:text-red-400",
        iconWrap: "bg-red-500/10",
        icon: "text-red-500",
        button: "bg-red-500 hover:bg-red-600 shadow-sm shadow-red-200 dark:shadow-none",
        gradient: "from-red-500 via-red-500 to-rose-600",
        selector: "bg-white text-red-500 shadow-sm",
        placeholderTop: "bg-red-500",
        featureHover: "hover:border-red-200 dark:hover:border-red-900/60",
      };

  const prev = () =>
    setActiveScreen((s) => (s - 1 + screens.length) % screens.length);
  const next = () =>
    setActiveScreen((s) => (s + 1) % screens.length);

  const featureSet =
    project.titleKey.includes("netservice")
      ? [
          {
            Icon: KeyRound,
            label: t(`${projectRoot}.features.dashboard.label`),
            sub: t(`${projectRoot}.features.dashboard.sub`),
          },
          {
            Icon: FileText,
            label: t(`${projectRoot}.features.services.label`),
            sub: t(`${projectRoot}.features.services.sub`),
          },
          {
            Icon: Wallet,
            label: t(`${projectRoot}.features.analytics.label`),
            sub: t(`${projectRoot}.features.analytics.sub`),
          },
          {
            Icon: LayoutDashboard,
            label: t(`${projectRoot}.features.followup.label`),
            sub: t(`${projectRoot}.features.followup.sub`),
          },
        ]
      : [
          {
            Icon: Fingerprint,
            label: t(`${projectRoot}.features.auth.label`),
            sub: t(`${projectRoot}.features.auth.sub`),
          },
          {
            Icon: ShieldCheck,
            label: t(`${projectRoot}.features.vote.label`),
            sub: t(`${projectRoot}.features.vote.sub`),
          },
          {
            Icon: BarChart3,
            label: t(`${projectRoot}.features.results.label`),
            sub: t(`${projectRoot}.features.results.sub`),
          },
          {
            Icon: BadgeCheck,
            label: t(`${projectRoot}.features.profile.label`),
            sub: t(`${projectRoot}.features.profile.sub`),
          },
        ];

  const screenLabels = project.titleKey.includes("netservice")
    ? [
        t(`${projectRoot}.screens.accueil`),
        t(`${projectRoot}.screens.services`),
        t(`${projectRoot}.screens.commandes`),
        t(`${projectRoot}.screens.profil`),
      ]
    : [
        t(`${projectRoot}.screens.connexion`),
        t(`${projectRoot}.screens.scrutins`),
        t(`${projectRoot}.screens.resultats`),
        t(`${projectRoot}.screens.profil`),
      ];

  return (
    <Card className="flex flex-col lg:flex-row overflow-hidden rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg shadow-slate-100 dark:shadow-none">

      {/* LEFT – Info */}
      <div className="flex flex-col justify-between p-8 lg:p-12 lg:w-[52%]">
        <div>
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-bold tracking-widest uppercase mb-6 ${accent.badge}`}>
            <Smartphone size={11} strokeWidth={2.5} />
            <span>{isNetService ? t("webMobileFounderBadge") : t("mobileAppBadge")}</span>
          </div>

          {/* Title */}
          <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-1">
            {t(project.titleKey)}
          </h3>
          <p className={`text-sm font-semibold mb-5 tracking-tight ${accent.title}`}>
            {t(`${projectRoot}.subtitle`) || t("mobileAppSubtitle")}
          </p>

          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 mb-8 max-w-lg">
            {t(project.descriptionKey)}
          </p>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {featureSet.map(({ Icon, label, sub }) => (
              <div
                key={label}
                className={`flex items-start gap-3 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 px-4 py-3 transition-colors ${accent.featureHover}`}
              >
                <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${accent.iconWrap}`}>
                  <Icon size={14} className={accent.icon} strokeWidth={2} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight">
                    {label}
                  </p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 leading-snug">
                    {sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer – tags + actions */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getTagStyle(tag)}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            {project.liveUrl !== "#" && (
              <Button
                size="sm"
                className={`rounded-xl font-bold text-white ${accent.button}`}
                asChild
              >
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-3.5 w-3.5" />
                  {t("demo")}
                </a>
              </Button>
            )}
            {project.githubUrl !== "#" && (
              <Button size="sm" variant="outline" className="rounded-xl font-bold" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-3.5 w-3.5" />
                  {t("code")}
                </a>
              </Button>
            )}
            {project.liveUrl === "#" && project.githubUrl === "#" && (
              <span className="self-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {t("proprietary")}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT – Phone showcase */}
      <div className={`relative flex flex-col items-center justify-center lg:w-[48%] px-6 pt-20 pb-8 min-h-[580px] overflow-hidden bg-gradient-to-br ${accent.gradient}`}>

        {/* Geometric rings */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.08]">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-2 border-white" />
          <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full border border-white" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full border-2 border-white" />
          <div className="absolute -bottom-6 -left-6 w-52 h-52 rounded-full border border-white" />
        </div>

        {/* Screen label selector */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 border border-white/15 bg-black/25 backdrop-blur-md rounded-full px-2 py-1.5 shadow-lg max-w-[92%] overflow-x-auto">
          {screenLabels.map((label, i) => (
            <button
              key={i}
              onClick={() => setActiveScreen(i)}
              className={`whitespace-nowrap px-3 py-1 rounded-full text-[10px] font-bold tracking-wide transition-all duration-200 ${
                activeScreen === i
                  ? accent.selector
                  : "text-white/75 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Phone + controls */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Phone shell (metallic chassis + proportional bezel, no overflow-hidden so side buttons show) */}
          <div className="relative w-[228px] sm:w-[244px] rounded-[2.5rem] p-[9px] bg-gradient-to-b from-slate-700 via-[#0d1117] to-slate-800 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65)] ring-1 ring-white/25">
            {/* Subtle top earpiece speaker embedded in bezel (never overlaps screenshot) */}
            <div className="absolute top-[4px] left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-full bg-slate-600/80 z-30" />

            {/* Screen area (exact 9:19.5 smartphone aspect ratio with concentric corners) */}
            <div className="relative aspect-[9/19.5] w-full rounded-[1.95rem] overflow-hidden bg-slate-950 ring-1 ring-black/60">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.22, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  {screens[activeScreen] ? (
                    <Image
                      src={screens[activeScreen]}
                      alt={`Capture d'écran ${screenLabels[activeScreen]} - Application Mobile ${t(project.titleKey)} (RAFALIMANANA Ranto H.)`}
                      fill
                      sizes="(max-width: 640px) 220px, 240px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col">
                      <div className={`h-[38%] ${accent.placeholderTop} flex flex-col justify-end px-4 pb-5`}>
                        <div className="w-14 h-1.5 bg-white/30 rounded-full mb-2" />
                        <div className="w-28 h-4 bg-white rounded-full mb-1.5" />
                        <div className="w-20 h-2 bg-white/50 rounded-full" />
                      </div>
                      <div className="flex-1 bg-slate-50 p-3 space-y-2.5">
                        {[...Array(3)].map((_, j) => (
                          <div key={j} className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 space-y-1.5">
                            <div className="w-3/4 h-2.5 bg-slate-200 rounded-full" />
                            <div className="w-1/2 h-2 bg-slate-100 rounded-full" />
                            <div className="w-full h-1 bg-red-100 rounded-full mt-1" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Subtle glass sheen */}
              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.12]" />
            </div>

            {/* Physical side buttons */}
            <div className="absolute -right-[3px] top-[115px] w-[3px] h-12 bg-gradient-to-b from-slate-500 to-slate-700 rounded-r-sm" />
            <div className="absolute -left-[3px] top-[76px] w-[3px] h-5 bg-gradient-to-b from-slate-500 to-slate-700 rounded-l-sm" />
            <div className="absolute -left-[3px] top-[106px] w-[3px] h-9 bg-gradient-to-b from-slate-500 to-slate-700 rounded-l-sm" />
            <div className="absolute -left-[3px] top-[150px] w-[3px] h-9 bg-gradient-to-b from-slate-500 to-slate-700 rounded-l-sm" />
          </div>

          {/* Arrow nav + dot indicators */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={prev}
              aria-label={t("prevScreen")}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 border border-white/15 text-white hover:bg-white/25 transition-colors"
            >
              <ChevronLeft size={16} strokeWidth={2.5} />
            </button>

            <div className="flex gap-1.5">
              {screenLabels.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveScreen(i)}
                  aria-label={screenLabels[i]}
                  className={`rounded-full transition-all duration-300 ${
                    activeScreen === i
                      ? "w-5 h-2 bg-white"
                      : "w-2 h-2 bg-white/35 hover:bg-white/55"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label={t("nextScreen")}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 border border-white/15 text-white hover:bg-white/25 transition-colors"
            >
              <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
};

/* ─────────────────────────────────────────
   Standard Project Card
───────────────────────────────────────── */
const RegularProjectCard = ({ project, t }: { project: Project; t: (key: string) => string }) => (
  <Card className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-100 dark:border-slate-800/60 bg-white dark:bg-slate-900/60 shadow-none transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/70 dark:hover:shadow-cyan-500/5 hover:-translate-y-1">
    {/* Image */}
    <div className="relative aspect-[16/10] w-full overflow-hidden">
      <Image
        src={project.image}
        alt={`Projet ${t(project.titleKey)} - Développement par RAFALIMANANA Ranto Handraina`}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div className="hidden lg:flex absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent p-5 items-end opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-300">
        <div className="flex w-full gap-2.5 translate-y-3 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0 transition-transform duration-300">
          {project.liveUrl !== "#" && (
            <Button
              size="sm"
              className="flex-1 rounded-xl bg-cyan-500 font-bold text-white hover:bg-cyan-400 text-xs"
              asChild
            >
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                {t("demo")}
              </a>
            </Button>
          )}
          {project.githubUrl !== "#" && (
            <Button
              size="sm"
              variant="outline"
              className="flex-1 rounded-xl border-white/20 bg-white/10 font-bold text-white backdrop-blur-md hover:bg-white/20 text-xs"
              asChild
            >
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-1.5 h-3.5 w-3.5" />
                {t("code")}
              </a>
            </Button>
          )}
          {project.liveUrl === "#" && project.githubUrl === "#" && (
            <p className="w-full text-center text-[10px] font-bold uppercase tracking-widest text-white/50">
              {t("proprietary")}
            </p>
          )}
        </div>
      </div>
    </div>

    {/* Content */}
    <CardContent className="flex flex-1 flex-col p-6">
      <div className="mb-2.5 flex items-start justify-between gap-2">
        <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-white">
          {t(project.titleKey)}
        </h3>
        <Layers size={14} className="mt-0.5 shrink-0 text-slate-300 dark:text-slate-600" />
      </div>

      <p className="mb-5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        {t(project.descriptionKey)}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getTagStyle(tag)}`}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Always visible actions on mobile & tablet */}
      <div className="flex lg:hidden items-center gap-2.5 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
        {project.liveUrl !== "#" && (
          <Button
            size="sm"
            className="flex-1 rounded-xl bg-cyan-500 font-bold text-white hover:bg-cyan-600 text-xs"
            asChild
          >
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
              {t("demo")}
            </a>
          </Button>
        )}
        {project.githubUrl !== "#" && (
          <Button
            size="sm"
            variant="outline"
            className="flex-1 rounded-xl font-bold text-xs"
            asChild
          >
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-1.5 h-3.5 w-3.5" />
              {t("code")}
            </a>
          </Button>
        )}
        {project.liveUrl === "#" && project.githubUrl === "#" && (
          <p className="w-full text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {t("proprietary")}
          </p>
        )}
      </div>
    </CardContent>
  </Card>
);

/* ─────────────────────────────────────────
   Projects Section – main export
───────────────────────────────────────── */
const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState("all");
  const t = useTranslations("projects");

  const filteredProjects = projects.filter((p) =>
    activeTab === "all"
      ? true
      : p.categories
        ? p.categories.includes(activeTab as Project["category"])
        : p.category === activeTab
  );

  const featuredProjects = filteredProjects.filter(
    (p) => p.isMobile && p.titleKey.includes("netservice")
  );
  const otherMobileProjects = filteredProjects.filter(
    (p) => p.isMobile && !p.titleKey.includes("netservice")
  );
  const regularProjects = filteredProjects.filter((p) => !p.isMobile);

  return (
    <section
      id="projects"
      className="py-24 bg-slate-50 dark:bg-[#020617] transition-colors duration-500"
    >
      <div className="container mx-auto px-4 md:px-6">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-200 dark:border-cyan-900/60 bg-cyan-50 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400 text-[10px] font-bold tracking-widest uppercase">
              <FolderCode size={12} strokeWidth={2.5} />
              <span>{t("badge")}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              {t("title")}{" "}
              <span className="text-cyan-500">{t("subtitle")}</span>
            </h2>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full lg:w-auto">
            <TabsList className="flex h-11 w-full items-center justify-start overflow-x-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 gap-0.5 lg:w-auto">
              {["all", "frontend", "fullstack", "data", "mobile"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="min-w-max rounded-xl px-5 py-1.5 text-xs font-bold capitalize transition-all text-slate-500 dark:text-slate-400
                    data-[state=active]:bg-slate-900 data-[state=active]:text-white data-[state=active]:shadow-sm
                    dark:data-[state=active]:bg-white dark:data-[state=active]:text-slate-900"
                >
                  {tab === "mobile"
                    ? "Mobile"
                    : t(`tabs.${tab}`) || tab}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Featured project first (NET Service) */}
        {featuredProjects.length > 0 && (
          <div className={`${regularProjects.length > 0 || otherMobileProjects.length > 0 ? "mb-6" : ""} space-y-6`}>
            <AnimatePresence mode="popLayout">
              {featuredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                >
                  <MobileProjectCard project={project} t={t} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Regular project grid */}
        {regularProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {regularProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                >
                  <RegularProjectCard project={project} t={t} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Other mobile project cards */}
        {otherMobileProjects.length > 0 && (
          <div className={`${regularProjects.length > 0 || featuredProjects.length > 0 ? "mt-6" : ""} space-y-6`}>
            <AnimatePresence mode="popLayout">
              {otherMobileProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                >
                  <MobileProjectCard project={project} t={t} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
