
'use client';

import { Carousel } from "antd";

const workStyles = [
    {
        number: "01",
        icon: "🎯",
        title: "Foco na experiência do usuário",
        description:
            "Acredito que um bom software vai além de funcionar. Busco criar experiências intuitivas, interfaces bem construídas e soluções que realmente facilitem a vida de quem utiliza.",
        tags: ["UX/UI", "Usabilidade", "Acessibilidade"],
    },
    {
        number: "02",
        icon: "⚡",
        title: "Autonomia e iniciativa",
        description:
            "Gosto de transformar ideias em soluções reais. Tenho iniciativa para pesquisar, aprender, tomar decisões técnicas e desenvolver funcionalidades do início ao fim.",
        tags: ["Proatividade", "Autonomia", "Iniciativa"],
    },
    {
        number: "03",
        icon: "🧠",
        title: "Aprendizado contínuo",
        description:
            "A tecnologia está sempre evoluindo, e acredito que um bom desenvolvedor precisa evoluir junto. Estou constantemente explorando ferramentas, conceitos e novas maneiras de construir software.",
        tags: ["Curiosidade", "Evolução", "Adaptabilidade"],
    },
    {
        number: "04",
        icon: "🛠️",
        title: "Resolução de problemas",
        description:
            "Encaro desafios técnicos como oportunidades de evolução. Gosto de investigar problemas, entender suas causas e encontrar soluções eficientes, mantendo a qualidade do código.",
        tags: ["Pensamento lógico", "Análise", "Eficiência"],
    },
    {
        number: "05",
        icon: "📐",
        title: "Organização e qualidade",
        description:
            "Procuro desenvolver aplicações com código organizado, componentes reutilizáveis e estruturas que facilitem a manutenção e evolução dos projetos.",
        tags: ["Clean Code", "Organização", "Manutenibilidade"],
    },
    {
        number: "06",
        icon: "🚀",
        title: "Visão de produto",
        description:
            "Não penso apenas na implementação de funcionalidades. Procuro entender o propósito de cada projeto, suas necessidades e como a tecnologia pode gerar valor na prática.",
        tags: ["Visão de negócio", "Estratégia", "Resultados"],
    },
];

export default function History() {
    return (
        <section className="flex flex-col gap-12 items-center justify-center mx-auto w-[90%] pb-20">

            {/* WORK STYLE */}
            <div className="w-full flex flex-col gap-8">

                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex flex-col gap-3">
                        <span className="text-purple-500 font-semibold text-sm tracking-widest uppercase">
                            Minha mentalidade
                        </span>

                        <h2 className="text-3xl lg:text-4xl font-bold">
                            Como eu trabalho
                        </h2>

                        <p className="text-gray-500 dark:text-gray-400 max-w-xl">
                            Mais do que tecnologias, acredito que a
                            maneira de pensar e trabalhar faz toda
                            a diferença na construção de bons produtos.
                        </p>
                    </div>

                    <span className="text-sm text-gray-400">
                        06 características
                    </span>
                </div>

                {/* CAROUSEL */}
                <div className="work-carousel relative">
                    <Carousel
                        autoplay
                        autoplaySpeed={5000}
                        pauseOnHover
                        dots
                        arrows
                        infinite
                        slidesToShow={1}
                        slidesToScroll={1}
                    >
                        {workStyles.map((item) => (
                            <div key={item.number} className="pb-10">
                                <div className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#111] p-7 lg:p-12 min-h-85 lg:min-h-77.5">

                                    {/* DECORATION */}
                                    <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

                                    <div className="relative z-10 flex flex-col justify-between h-full gap-10">

                                        <div className="flex items-center justify-between">
                                            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-purple-500/10 text-3xl">
                                                {item.icon}
                                            </div>

                                            <span className="text-5xl lg:text-7xl font-bold text-gray-100 dark:text-white/5">
                                                {item.number}
                                            </span>
                                        </div>

                                        <div className="flex flex-col gap-4 max-w-3xl">
                                            <h3 className="text-2xl lg:text-3xl font-bold">
                                                {item.title}
                                            </h3>

                                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm lg:text-base">
                                                {item.description}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {item.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/10"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                    </div>
                                </div>
                            </div>
                        ))}
                    </Carousel>
                </div>
            </div>

        </section>
    );
}
