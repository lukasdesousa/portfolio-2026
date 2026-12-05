
'use client';

import About from "@/ui/containers/about/About";
import Picture from "@/ui/containers/picture/Picture";
import Header from "@/ui/header/Header";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import Chat from "@/ui/components/chat/Chat";
import History from "@/ui/containers/me/History";
import { ArrowDown, ArrowRight, Code2, Sparkles } from "lucide-react";

const description = [
    "Desenvolvimento Full-Stack",
    "React e Next.js",
    "TypeScript",
    "Node.js",
    "Interfaces modernas",
    "Soluções digitais",
];

export default function Home() {
    const [phraseIndex, setPhraseIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPhraseIndex((current) => (current + 1) % description.length);
        }, 2800);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <Header />

            <main className="relative w-full overflow-hidden">

                {/* HERO */}
                <section className="relative isolate flex min-h-170 items-center overflow-hidden px-6 py-20 sm:py-24 lg:min-h-190 lg:px-16 xl:px-30">

                    {/* BACKGROUND */}
                    <div className="pointer-events-none absolute inset-0 -z-10">
                        <div className="absolute -top-40 left-[10%] h-105 w-105 rounded-full bg-purple-500/12 blur-[130px]" />
                        <div className="absolute -right-40 bottom-0 h-112.5 w-112.5 rounded-full bg-blue-500/10 blur-[140px]" />

                        <div
                            className="absolute inset-0 opacity-[0.025] dark:opacity-[0.045]"
                            style={{
                                backgroundImage:
                                    "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                                backgroundSize: "48px 48px",
                            }}
                        />
                    </div>

                    <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 mt-15">

                        {/* TEXT */}
                        <div className="relative z-10 flex flex-col items-start">

                            {/* EYEBROW */}
                            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-purple-500/20 bg-purple-500/6 px-4 py-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-500 opacity-50" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-500" />
                                </span>

                                <span className="text-[11px] font-semibold tracking-[0.16em] text-purple-600 uppercase dark:text-purple-300">
                                    Desenvolvedor de software
                                </span>
                            </div>

                            {/* HEADING */}
                            <h1 className="max-w-3xl text-[2.8rem] leading-[1.08] font-bold tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem] xl:text-[5.2rem]">
                                Transformo ideias em{" "}
                                <span className="bg-linear-to-r from-purple-500 via-violet-500 to-blue-500 bg-clip-text text-transparent">
                                    experiências digitais.
                                </span>
                            </h1>

                            {/* NAME */}
                            <div className="mt-7 flex items-center gap-3">
                                <span className="h-px w-8 bg-purple-500" />
                                <p className="text-sm font-medium tracking-wide text-gray-500 dark:text-gray-400">
                                    Eu sou <span className="font-semibold text-gray-900 dark:text-white">Lukas Souza</span>
                                </p>
                            </div>

                            {/* DESCRIPTION */}
                            <p className="mt-5 max-w-xl text-base leading-8 text-gray-500 dark:text-gray-400 sm:text-lg">
                                Desenvolvo aplicações web modernas, unindo tecnologia,
                                criatividade e atenção aos detalhes para transformar
                                problemas em soluções funcionais.
                            </p>

                            {/* ROTATING TECHNOLOGIES */}
                            <div className="mt-8 flex min-h-12 w-full max-w-md items-center gap-3 rounded-xl border border-gray-200/80 bg-white/60 px-4 py-3 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/3">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500">
                                    <Code2 size={17} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <span className="mb-0.5 block text-[9px] font-bold tracking-[0.15em] text-gray-400 uppercase">
                                        Minha atuação
                                    </span>

                                    <div className="relative h-5 overflow-hidden">
                                        <AnimatePresence mode="wait">
                                            <motion.p
                                                key={phraseIndex}
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -12 }}
                                                transition={{ duration: 0.3 }}
                                                className="absolute inset-0 truncate text-sm font-semibold text-gray-800 dark:text-gray-200"
                                            >
                                                {description[phraseIndex]}
                                            </motion.p>
                                        </AnimatePresence>
                                    </div>
                                </div>

                                <Sparkles
                                    size={17}
                                    className="shrink-0 text-purple-400"
                                />
                            </div>

                            {/* ACTIONS */}
                            <div className="mt-9 flex w-full flex-wrap items-center gap-3">
                                <Link
                                    href="/projects"
                                    className="group inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-purple-600 px-6 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-purple-600/30"
                                >
                                    Explorar projetos
                                    <ArrowRight
                                        size={17}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </Link>
                            </div>

                            {/* BOTTOM DETAIL */}
                            <div className="mt-12 hidden items-center gap-3 text-xs text-gray-400 sm:flex">
                                <span className="h-px w-10 bg-gray-300 dark:bg-gray-700" />
                                Construindo, aprendendo e evoluindo através do código.
                            </div>
                        </div>

                        {/* IMAGE */}
                        <div className="relative mx-auto flex w-full max-w-110 items-center justify-center lg:max-w-125">

                            <div className="absolute inset-8 rounded-full bg-purple-500/20 blur-[100px]" />
                            <div className="absolute inset-0 rounded-full border border-purple-500/8 scale-90" />
                            <div className="absolute inset-5 rounded-full border border-blue-500/8 scale-90" />

                            <motion.div
                                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="relative z-10 w-full"
                            >
                                <div className="relative overflow-hidden rounded-4xl border border-white/60 bg-white/50 p-3 shadow-2xl shadow-purple-950/10 backdrop-blur-xl dark:border-white/10 dark:bg-white/3">
                                    <div className="relative flex min-h-85 items-center justify-center overflow-hidden rounded-3xl bg-linear-to-br from-purple-500/[0.07] via-transparent to-blue-500/8 sm:min-h-100">
                                        <Picture />
                                    </div>

                                    <div className="flex items-center justify-between gap-3 px-3 pt-5 pb-2">
                                        <div>
                                            <p className="text-sm font-bold">
                                                Lukas Souza
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Software Developer
                                            </p>
                                        </div>

                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/15 bg-purple-500/10 text-purple-500">
                                            <Code2 size={19} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* FLOATING DETAIL */}
                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -right-3 bottom-20 z-20 hidden items-center gap-3 rounded-2xl border border-gray-200/80 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-[#171717]/90 sm:flex"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                                    <Sparkles size={17} />
                                </div>

                                <div>
                                    <p className="text-xs font-bold">
                                        Criatividade + Código
                                    </p>
                                    <p className="mt-1 text-[10px] text-gray-500">
                                        Ideias transformadas em projetos
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* SCROLL INDICATOR */}
                    <Link
                        href="#sobre"
                        aria-label="Ir para a seção sobre"
                        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-400 transition hover:text-purple-500 lg:flex"
                    >
                        <span className="text-[9px] font-semibold tracking-[0.2em] uppercase">
                            Scroll para explorar
                        </span>
                        <ArrowDown size={16} className="animate-bounce" />
                    </Link>
                </section>

                {/* ABOUT */}
                <section
                    id="sobre"
                    className="scroll-mt-24 px-6 py-20 lg:px-30 lg:py-28"
                >
                    <About />
                </section>

                {/* CHAT */}
                <section>
                    <Chat projectMode={false} />
                </section>

                {/* HISTORY */}
                <section className=" px-6 py-16 dark:border-white/10 lg:px-30 lg:py-24">
                    <History />
                </section>

            </main>
        </>
    );
}
