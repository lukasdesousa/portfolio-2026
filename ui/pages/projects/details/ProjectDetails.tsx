
'use client';

import Image from "next/image";
import Link from "next/link";
import Header from "@/ui/header/Header";
import { projectsInfo } from "./ProjectsInfo";
import { Button, Tag } from "antd";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowUpRight,
    GitBranch,
    Sparkles,
    Target,
    Lightbulb,
    Code2,
    ExternalLink,
    Layers3,
} from "lucide-react";
import Chat from "@/ui/components/chat/Chat";

export default function ProjectsDetails({
    projectName,
}: {
    projectName: string;
}) {
    const router = useRouter();
    const [openChat, setOpenChat] = useState(false);

    const projectInfo = useMemo(
        () =>
            projectsInfo.find(
                (project) =>
                    project.title.toLowerCase() === projectName.toLowerCase()
            ),
        [projectName]
    );

    useEffect(() => {
        if (!projectInfo) {
            router.replace("/projects");
        }
    }, [projectInfo, router]);

    if (!projectInfo) return null;

    const sections = [
        {
            label: "Objetivo",
            subtitle: "O que motivou a criação",
            description: projectInfo.cards?.[0],
            image: projectInfo.srcs?.[0],
            icon: Target,
            color: "purple",
            reverse: false,
        },
        {
            label: "Desafios",
            subtitle: "Os obstáculos durante o desenvolvimento",
            description: projectInfo.cards?.[1],
            image: projectInfo.srcs?.[1],
            icon: Code2,
            color: "pink",
            reverse: true,
        },
        {
            label: "Meu aprendizado",
            subtitle: "Conhecimentos e experiências adquiridas",
            description: projectInfo.cards?.[2],
            image: projectInfo.srcs?.[2],
            icon: Lightbulb,
            color: "emerald",
            reverse: false,
        },
    ].filter((section) => section.description || section.image);

    const gallery = projectInfo.srcs?.filter(Boolean) ?? [];

    return (
        <>
            <Header />

            <main className="relative min-h-screen overflow-hidden">
                {/* BACKGROUND GLOW */}
                <div className="pointer-events-none absolute top-0 left-1/4 z-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
                <div className="pointer-events-none absolute top-162.5 right-0 z-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

                {/* HERO */}
                <section className="relative px-6 pt-12 pb-16 lg:px-30 lg:pt-16 lg:pb-24">
                    <div className="mx-auto max-w-7xl">
                        <Link
                            href="/projects"
                            className="mb-12 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-purple-500"
                        >
                            <ArrowLeft size={16} />
                            Voltar aos projetos
                        </Link>

                        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
                            {/* PROJECT INFO */}
                            <div className="relative z-10 flex flex-col items-start gap-6">
                                <div className="flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-2">
                                    <Sparkles
                                        size={14}
                                        className="text-purple-500"
                                    />
                                    <span className="text-xs font-semibold tracking-wider text-purple-500 uppercase">
                                        Estudo de caso
                                    </span>
                                </div>

                                <div className="space-y-4">
                                    <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl capitalize">
                                        {projectName.toLowerCase() === "mundocripto"
                                            ? "Mundo Cripto"
                                            : projectInfo.title}
                                        <span className="text-purple-500">.</span>
                                    </h1>

                                    <p className="max-w-xl text-base leading-relaxed text-gray-500 dark:text-gray-400 sm:text-lg">
                                        {projectInfo.description}
                                    </p>
                                </div>

                                {/* PROJECT METADATA */}
                                {projectInfo.date && (
                                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                                        <span className="rounded-lg border border-gray-200 px-3 py-2 dark:border-white/10">
                                            <span className="font-semibold text-gray-700 dark:text-gray-300">
                                                Desenvolvido em:
                                            </span>{" "}
                                            {projectInfo.date}
                                        </span>
                                    </div>
                                )}

                                {/* ACTIONS */}
                                <div className="mt-2 flex flex-wrap gap-3">
                                    {projectInfo.link &&
                                        projectInfo.title.toLowerCase() !== "portfolio" && (
                                            <Button
                                                type="primary"
                                                size="large"
                                                icon={<ExternalLink size={16} />}
                                                href={projectInfo.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="h-12! rounded-xl! bg-purple-600! px-6! font-semibold!"
                                            >
                                                Ver em produção
                                            </Button>
                                        )}

                                    {projectInfo.github && (
                                        <Button
                                            size="large"
                                            icon={<GitBranch size={17} />}
                                            href={projectInfo.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="h-12! rounded-xl! px-6!"
                                        >
                                            GitHub
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {/* MAIN IMAGE */}
                            <div className="relative mx-auto w-full max-w-135">
                                <div className="absolute inset-10 rounded-full bg-purple-500/20 blur-[100px]" />

                                <div className="relative overflow-hidden rounded-[28px] border border-gray-200/80 bg-white/70 p-3 shadow-2xl shadow-purple-950/10 dark:border-white/10 dark:bg-white/3">
                                    <div className="relative aspect-4/3 overflow-hidden rounded-[20px] bg-gray-100 dark:bg-white/5">
                                        {projectInfo.main_image ? (
                                            <Image
                                                src={projectInfo.main_image}
                                                alt={`Imagem principal do projeto ${projectInfo.title}`}
                                                fill
                                                priority
                                                sizes="(max-width: 1024px) 100vw, 540px"
                                                className="object-contain p-4 transition duration-700 hover:scale-[1.03]"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <Layers3
                                                    size={64}
                                                    className="text-purple-500/40"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between gap-3 px-3 pt-4 pb-2">
                                        <div>
                                            <p className="text-sm font-semibold">
                                                {projectInfo.title}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Projeto desenvolvido por mim
                                            </p>
                                        </div>

                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10">
                                            <Sparkles
                                                size={18}
                                                className="text-purple-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* PROJECT OVERVIEW */}
                {sections.length > 0 && (
                    <section className="relative border-t border-gray-200/70 dark:border-white/10">
                        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-30 lg:py-24">
                            <div className="mb-16 max-w-xl">
                                <span className="text-xs font-bold tracking-[0.2em] text-purple-500 uppercase">
                                    Por trás do projeto
                                </span>

                                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                                    Da ideia à execução
                                    <span className="text-purple-500">.</span>
                                </h2>

                                <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                                    Conheça o processo, os desafios e as experiências
                                    que fizeram parte deste desenvolvimento.
                                </p>
                            </div>

                            <div className="space-y-20 lg:space-y-28">
                                {sections.map((section, index) => {
                                    const Icon = section.icon;

                                    return (
                                        <article
                                            key={section.label}
                                            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                                                section.reverse ? "lg:[&>*:first-child]:order-2" : ""
                                            }`}
                                        >
                                            {/* IMAGE */}
                                            <div className="group relative">
                                                {section.image ? (
                                                    <>
                                                        <div className="absolute inset-5 rounded-[28px] bg-purple-500/15 blur-2xl transition duration-500 group-hover:bg-purple-500/25" />

                                                        <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-2 shadow-xl shadow-black/5 dark:border-white/10 dark:bg-white/3">
                                                            <div className="relative aspect-16/10 overflow-hidden rounded-[18px] bg-gray-100 dark:bg-white/5">
                                                                <Image
                                                                    src={section.image}
                                                                    alt={`${section.label} - ${projectInfo.title}`}
                                                                    fill
                                                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                                                    className="object-contain transition duration-700 group-hover:scale-[1.03]"
                                                                />
                                                            </div>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="flex aspect-16/10 items-center justify-center rounded-3xl border border-purple-500/20 bg-purple-500/5">
                                                        <Icon
                                                            size={56}
                                                            className="text-purple-500/50"
                                                        />
                                                    </div>
                                                )}
                                            </div>

                                            {/* TEXT */}
                                            <div className="flex flex-col items-start gap-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-500">
                                                        <Icon size={21} />
                                                    </div>

                                                    <Tag
                                                        variant="filled"
                                                        color={section.color}
                                                        className="rounded-full! px-3! py-1! font-semibold!"
                                                    >
                                                        {section.label.toUpperCase()}
                                                    </Tag>
                                                </div>

                                                <div className="space-y-3">
                                                    <span className="text-xs font-medium text-gray-400">
                                                        ETAPA 0{index + 1}
                                                    </span>

                                                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                                        {section.subtitle}
                                                        <span className="text-purple-500">.</span>
                                                    </h3>

                                                    {section.description && (
                                                        <p className="text-base leading-8 text-gray-500 dark:text-gray-400">
                                                            {section.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* GALLERY */}
                {gallery.length > 3 && (
                    <section className="border-t border-gray-200/70 dark:border-white/10">
                        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-30 lg:py-24">
                            <div className="mb-10">
                                <span className="text-xs font-bold tracking-[0.2em] text-purple-500 uppercase">
                                    Galeria
                                </span>

                                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                                    Mais detalhes do projeto
                                    <span className="text-purple-500">.</span>
                                </h2>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                {gallery.slice(3).map((src, index) => (
                                    <div
                                        key={`${src}-${index}`}
                                        className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 dark:border-white/10 dark:bg-white/3"
                                    >
                                        <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100 dark:bg-white/5">
                                            <Image
                                                src={src}
                                                alt={`Captura adicional ${index + 1} de ${projectInfo.title}`}
                                                fill
                                                sizes="(max-width: 640px) 100vw, 50vw"
                                                className="object-contain transition duration-500 group-hover:scale-[1.03]"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* FINAL CTA */}
                <section className="relative overflow-hidden border-t border-gray-200/70 px-6 py-20 dark:border-white/10 lg:py-28">
                    <div className="absolute inset-0 bg-linear-to-b from-purple-500/3 to-blue-500/6" />

                    <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-500">
                            <Sparkles size={25} />
                        </div>

                        <span className="text-xs font-bold tracking-[0.2em] text-purple-500 uppercase">
                            Explore mais
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
                            Quer saber mais sobre este projeto?
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-gray-500 dark:text-gray-400 sm:text-base">
                            Converse comigo sobre as tecnologias, decisões técnicas
                            e funcionalidades utilizadas no desenvolvimento de{" "}
                            {projectInfo.title}.
                        </p>

                        <Button
                            type="primary"
                            size="large"
                            icon={<Sparkles size={17} />}
                            onClick={() => setOpenChat(true)}
                            className="mt-8! h-12! rounded-xl! bg-purple-600! px-7! font-semibold!"
                        >
                            Conversar sobre esse projeto
                            <ArrowUpRight size={16} />
                        </Button>

                        <Link
                            href="/projects"
                            className="mt-6 text-sm text-gray-500 transition hover:text-purple-500"
                        >
                            ← Explorar outros projetos
                        </Link>
                    </div>
                </section>

                <Chat
                    projectMode={true}
                    showChat={openChat}
                    setShowChat={setOpenChat}
                    projectTitle={projectInfo.title}
                />
            </main>
        </>
    );
}
