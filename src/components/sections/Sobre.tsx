const sobre = {
    titulo: 'Conheça mais sobre nós',
    paragrafos: [
        'A GC Solar é uma empresa especializada em soluções de energia solar fotovoltaica e investimentos em energia sustentável. Atuamos oferecendo projetos completos e personalizados para residências, comércios e indústrias unindo economia, eficiência energética e excelente retorno financeiro.',
        'Nosso trabalho vai além da geração de energia: ajudamos nossos clientes a enxergarem a energia solar como um investimento seguro, rentável e sustentável, proporcionando redução significativa na conta de energia, valorização do imóvel e previsibilidade financeira a longo prazo.Trabalhamos com transparência, qualidade e acompanhamento em todas as etapas do projeto',
    ],
    pilares: [
        {
            titulo: 'Qualidade',
            descricao: 'Equipamentos selecionados para oferecer desempenho e durabilidade.',
            imagem: '/pilar-qualidade.png',
        },
        {
            titulo: 'Economia',
            descricao: 'Soluções pensadas para reduzir os custos com energia.',
            imagem: '/pilar-economia.png',
        },
        {
            titulo: 'Confiança',
            descricao: 'Orientação clara e acompanhamento durante todo o projeto.',
            imagem: '/pilar-confianca.png',
        },
        {
            titulo: 'Sustentabilidade',
            descricao: 'Mais energia renovável para um futuro sustentável.',
            imagem: '/pilar-sustentabilidade.png',
        },
    ],
}

export default function Sobre() {
    return (
        <section id="sobre" className="scroll-mt-24 px-6 py-20">
            <div className="mx-auto max-w-5xl text-center">
                <p className="text-4xl font-semibold uppercase tracking-wider text-indigo-100">GC Solar 🌞</p>
                <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold text-white md:text-4xl">{sobre.titulo}</h2>

                <div className="mx-auto mt-6 max-w-2xl space-y-4 text-lg text-white/90">
                    {sobre.paragrafos.map((paragrafo) => (
                        <p key={paragrafo.slice(0, 40)}>{paragrafo}</p>
                    ))}
                </div>

                <ul className="mt-12 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
                    {sobre.pilares.map((pilar) => (
                        <li
                            key={pilar.titulo}
                            className="overflow-hidden rounded-2xl border border-white/20 bg-white shadow-sm"
                        >
                            <img
                                src={pilar.imagem}
                                alt=""
                                aria-hidden="true"
                                loading="lazy"
                                className="aspect-[4/3] w-full object-cover"
                            />
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-indigo-900">{pilar.titulo}</h3>
                                <p className="mt-2 text-sm text-gray-600">{pilar.descricao}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
