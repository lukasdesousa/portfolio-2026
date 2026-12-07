import Image from "next/image";
import Header from "@/ui/header/Header";
import Card from "../../components/card/Card";
import { projectsArray } from "./ProjectsArray";
import { BorderBeam, BorderBeamGradient } from "antd";

const presets: Array<{
    key: string;
    name: string;
    usage: string;
    description: string;
    color: BorderBeamGradient;
}> = [
        {
            key: 'sunset',
            name: 'Sunset',
            usage: 'Upgrade',
            description: 'A warm highlight for upgrade prompts, featured cards, and marketing blocks.',
            color: [
                { color: '#ff7a45', percent: 0 },
                { color: '#ff4d4f', percent: 49 },
                { color: '#ff85c0', percent: 100 },
            ],
        },
        {
            key: 'aurora',
            name: 'Aurora',
            usage: 'AI',
            description:
                'A vivid cool-toned beam suited for AI assistants, copilots, and automation panels.',
            color: [
                { color: '#7c3aed', percent: 0 },
                { color: '#06b6d4', percent: 57 },
                { color: '#67e8f9', percent: 100 },
            ],
        },
        {
            key: 'forest',
            name: 'Forest',
            usage: 'Recommendation',
            description:
                'A bright natural palette that feels good on recommendation and growth-oriented cards.',
            color: [
                { color: '#22c55e', percent: 0 },
                { color: '#a3e635', percent: 54 },
                { color: '#facc15', percent: 100 },
            ],
        },
        {
            key: 'ember',
            name: 'Ember',
            usage: 'Alert',
            description: 'A high-energy warm gradient for important alerts, launch cards, and hot paths.',
            color: [
                { color: '#fa541c', percent: 0 },
                { color: '#ff7875', percent: 46 },
                { color: '#ffd666', percent: 100 },
            ],
        },
        {
            key: 'nebula',
            name: 'Nebula',
            usage: 'Labs',
            description: 'A cool purple-pink mix that fits experimental modules and product lab surfaces.',
            color: [
                { color: '#2f54eb', percent: 0 },
                { color: '#722ed1', percent: 44 },
                { color: '#ff85c0', percent: 100 },
            ],
        },
    ];

export default function Projects() {
    return (
        <>
            <Header />
            <div className="min-h-screen flex items-center justify-center mt-15">
                <main className="w-full">
                    {/* HERO SECTION */}
                    <section className="relative overflow-hidden px-6 lg:px-30 pt-20 pb-12 lg:pt-24  lg:pb-16">

                        {/* GLOW */}
                        <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500/15 rounded-full blur-[100px] pointer-events-none " />
                        <div className="absolute bottom-0 right-10 w-64 h-64 bg-blue-500/15 rounded-full blur-[100px] pointer-events-none " />

                        <div className="relative z-10 grid lg:grid-cols-2 items-center gap-8 lg:gap-12">

                            {/* TEXT */}
                            <div className="flex flex-col gap-5">

                                <div className="flex items-center gap-3">
                                    <span className="w-7 h-0.5 bg-purple-500" />
                                    <span className="text-xs tracking-[0.2em] font-semibold text-purple-500 uppercase">
                                        Portfólio • Desenvolvedor Full-Stack
                                    </span>
                                </div>

                                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                                    Transformando ideias em{" "}
                                    <span className="bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                                        experiências digitais.
                                    </span>
                                </h1>

                                <p className="text-sm lg:text-base text-gray-500 dark:text-gray-400 leading-relaxed max-w-lg">
                                    Sou Lukas, desenvolvedor Full-Stack apaixonado por tecnologia.
                                    Construo aplicações web modernas, combinando criatividade,
                                    engenharia e atenção aos detalhes.
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {["React", "Next.js", "TypeScript", "Node.js"].map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1.5 rounded-full text-xs font-medium border border-purple-500/20 bg-purple-500/5 text-purple-600 dark:text-purple-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href="#projetos"
                                    className="w-fit px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-all hover:-translate-y-1"
                                >
                                    Explorar projetos ↗
                                </a>

                            </div>

                            {/* VISUAL */}
                            <div className="relative flex items-center justify-center">

                                <div className="absolute w-64 h-64 bg-purple-500/20 blur-[90px] rounded-full" />

                                <div className="relative w-full max-w-85 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/3 backdrop-blur-xl p-5 shadow-xl">

                                    <div className="flex justify-between items-center mb-4">
                                        <div className="flex gap-1.5">
                                            <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                            <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                        </div>

                                        <span className="text-[10px] text-gray-400 font-mono">
                                            developer.tsx
                                        </span>
                                    </div>

                                    <Image
                                        src="/images/stack.png"
                                        alt="Tecnologias de desenvolvimento"
                                        width={500}
                                        height={500}
                                        className="w-full h-auto object-contain drop-shadow-[0_0_25px_rgba(139,92,246,0.2)]"
                                    />

                                    <div className="border-t border-gray-200 dark:border-white/10 pt-4 mt-2">
                                        <p className="font-semibold text-sm">
                                            Full-Stack Developer
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Building digital experiences.
                                        </p>
                                    </div>

                                </div>
                            </div>

                        </div>


                    </section>

                    {/* PROJECTS SECTION */}
                    <section
                        id="projetos"
                        className="px-6 lg:px-30 pt-10 pb-24"
                    >
                        <div className="mb-10 flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <span className="w-7 h-0.5 bg-purple-500" />
                                <span className="text-xs tracking-[0.2em] font-semibold text-purple-500 uppercase">
                                    Portfólio
                                </span>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                                <div>
                                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                                        Projetos em destaque<span className="text-purple-500">.</span>
                                    </h2>

                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                                        Uma seleção de projetos que desenvolvi ao longo da minha jornada.
                                    </p>
                                </div>

                                <span className="text-xs text-gray-400 font-mono">
                                    {projectsArray.length} projetos
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {projectsArray.map((project, index) => (
                                <BorderBeam
                                    key={project.title}
                                    color={presets[index % presets.length].color}
                                >
                                    <Card
                                        title={project.title}
                                        date={project.date}
                                        description={project.description}
                                        stackSrc={project.stackSrc}
                                        src={project.src}
                                    />
                                </BorderBeam>
                            ))}
                        </div>
                    </section>
                </main>
            </div >
        </>
    );
}