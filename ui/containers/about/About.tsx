import Image from "next/image";


const dateXp = (init: Date): string => {
    const today = new Date();

    let years = today.getFullYear() - init.getFullYear();
    let months = today.getMonth() - init.getMonth();

    if (today.getDate() < init.getDate()) {
        months--;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    if (years === 0 && months === 0) {
        return "Menos de 1 mês";
    }

    const yearText = years > 0
        ? `${years} ${years === 1 ? "ano" : "anos"}`
        : "";

    const monthText = months > 0
        ? `${months} ${months === 1 ? "mês" : "meses"}`
        : "";

    return [yearText, monthText].filter(Boolean).join(" e ");
};

export default function About() {
    return (
        <div id="sobre" className="flex flex-col gap-10 items-center justify-center mx-auto w-[90%] text-left">
            
            <h1 className="text-3xl lg:text-4xl">Sobre mim</h1>

            <p className="lg:w-[90%]">
                Me chamo Lukas, tenho 21 anos e estou cursando Engenharia de Software, atualmente no 5º período.
                Sou um desenvolvedor full-stack apaixonado pelo que faço. Amante de tecnologia desde a infância,
                sempre busco aprender novas tecnologias e melhorar minhas habilidades. Tenho
                <strong> facilidade de aprender</strong>, <strong> fácil adaptação</strong>,
                <strong> espírito de liderança</strong>, <strong> vontade de crescer</strong>.
            </p>

            <h1 className="text-3xl lg:text-4xl">Stack</h1>

            <section className="flex flex-col gap-16 lg:w-full">

                <section className="flex flex-col lg:self-start">
                    <div className="flex flex-col lg:flex-row items-start gap-5">
                        <Image src="/images/typescript.png" alt="TypeScript" width={100} height={100} />
                        <div className="border border-gray-300 hidden lg:block h-30"></div>
                        <div className="flex flex-col gap-3">
                            <h2 className="font-bold">TypeScript</h2>
                            <p className="opacity-50">Tempo de experiência: <span>{dateXp(new Date("2024-01-01"))}</span></p>
                            <p>Tenho amplo conhecimento e experiência com projetos pessoais.</p>
                            <p className="font-bold">Tecnologia utilizada neste portfólio</p>
                        </div>
                    </div>
                </section>

                <section className="flex flex-col lg:self-end ">
                    <div className="flex flex-col lg:flex-row items-start gap-5">
                        <Image src="/images/nextjs.png" alt="Next.js" width={100} height={100} />
                        <div className="border border-gray-300 hidden lg:block h-30"></div>
                        <div className="flex flex-col gap-3">
                            <h2 className="font-bold">Next.js</h2>
                            <p className="opacity-50">Tempo de experiência: <span>{dateXp(new Date("2024-05-01"))}</span></p>
                            <p>Experiência com projetos front-end e back-end.</p>
                            <p className="font-bold">Tecnologia utilizada neste portfólio</p>
                        </div>
                    </div>
                </section>

                <section className="flex flex-col lg:self-start">
                    <div className="flex flex-col lg:flex-row items-start gap-5">
                        <Image src="/images/node.png" alt="Node.js" width={100} height={100} />
                        <div className="border border-gray-300 hidden lg:block h-30"></div>
                        <div className="flex flex-col gap-3">
                            <h2 className="font-bold">Node.js</h2>
                            <p className="opacity-50">Tempo de experiência: <span>{dateXp(new Date("2025-01-01"))}</span></p>
                            <p>Desenvolvimento de APIs com Node.js e Express.</p>
                        </div>
                    </div>
                </section>

                <section className="flex flex-col lg:self-end">
                    <div className="flex flex-col lg:flex-row items-start gap-5">
                        <Image src="/images/styledcomponents.png" alt="Styled Components" width={100} height={100} />
                        <div className="border border-gray-300 hidden lg:block h-30"></div>
                        <div className="flex flex-col gap-3">
                            <h2 className="font-bold">Styled Components</h2>
                            <p className="opacity-50">Tempo de experiência: <span>{dateXp(new Date("2024-08-01"))}</span></p>
                            <p>Interfaces modernas e responsivas.</p>
                        </div>
                    </div>
                </section>

                <section className="flex flex-col lg:self-start">
                    <div className="flex flex-col lg:flex-row items-start gap-5">
                        <Image src="/images/tailwind.png" alt="Tailwind CSS" width={100} height={100} />
                        <div className="border border-gray-300 hidden lg:block h-30"></div>
                        <div className="flex flex-col gap-3">
                            <h2 className="font-bold">Tailwind CSS</h2>
                            <p className="opacity-50">Tempo de experiência: <span>{dateXp(new Date("2025-10-01"))}</span></p>
                            <p>Aprendendo e criando aplicações responsivas.</p>
                            <p className="font-bold">Tecnologia utilizada neste portfólio</p>
                        </div>
                    </div>
                </section>

            </section>
        </div>
    );
}