/*
export default function Depoimentos() {
    return (
        <section id="depoimentos" className="scroll-mt-24 bg-white px-6 py-20">
            <div className="mx-auto max-w-5xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Depoimentos</p>
                <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">O que dizem nossos clientes</h2>

                <div className="mt-10 rounded-2xl border-2 border-dashed border-brand-200 p-10 text-center">
                    <p className="text-gray-600">
                        Os depoimentos de clientes serão incluídos quando forem fornecidos pela GC Solar.
                    </p>
                </div>
            </div>
        </section>
    )
}
    */

// novo codigo:
import { useEffect, useState } from 'react'
import { DEPOIMENTOS_MANUAIS, type Depoimento } from '../../data/depoimentos'
import '../depoimentos.css'

type Resposta = {
    nota: number | null
    total: number
    perfilUrl: string | null
    avaliacoes: Depoimento[]
}

const PERFIL_GOOGLE = 'https://www.google.com/maps/search/GC+Solar+Cianorte'

function Estrelas({ nota }: { nota: number }) {
    const cheias = Math.max(0, Math.min(5, Math.round(nota)))
    return (
        <span className="dep__estrelas" aria-label={`${nota.toFixed(1)} de 5 estrelas`}>
            {'★'.repeat(cheias)}
            <span className="dep__vazias">{'★'.repeat(5 - cheias)}</span>
        </span>
    )
}

export default function Depoimentos() {
    const [api, setApi] = useState<Resposta | null>(null)

    useEffect(() => {
        const controle = new AbortController()

        fetch('/api/depoimentos', { signal: controle.signal })
            .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
            .then((json: Resposta) => {
                if (json.avaliacoes?.length) setApi(json)
            })
            .catch(() => {
                // Vite dev sem vercel dev, API fora do ar ou Google recusando.
                // A seção segue com os depoimentos locais.
            })

        return () => controle.abort()
    }, [])

    const avaliacoes = api?.avaliacoes ?? DEPOIMENTOS_MANUAIS
    const perfilUrl = api?.perfilUrl ?? PERFIL_GOOGLE

    return (
        <section className="dep" id="depoimentos">
            <div className="dep__intro">
                <p className="dep__eyebrow">Depoimentos</p>
                <h2 className="dep__titulo">O que dizem nossos clientes</h2>

                {api?.nota != null && (
                    <p className="dep__nota">
                        <Estrelas nota={api.nota} />
                        <span>
                            {api.nota.toFixed(1).replace('.', ',')} de 5 · {api.total} avaliações
                        </span>
                    </p>
                )}
            </div>

            {avaliacoes.length === 0 ? (
                <p className="dep__vazio">
                    <a
                        className="dep__link"
                        href={perfilUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Ver as avaliações da GC Solar no Google Maps
                    </a>
                </p>
            ) : (
                <div className="dep__grade">
                    {avaliacoes.map((item, indice) => (
                        <article className="dep__card" key={`${item.autor}-${indice}`}>
                            <Estrelas nota={item.nota} />

                            <p className="dep__texto">{item.texto}</p>

                            <div className="dep__autor">
                                {item.autorFoto ? (
                                    <img
                                        className="dep__avatar"
                                        src={item.autorFoto}
                                        alt=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                    />
                                ) : (
                                    <span className="dep__avatar" aria-hidden="true">
                                        {item.autor.charAt(0)}
                                    </span>
                                )}

                                <div className="dep__autorInfo">
                                    {item.autorUrl ? (
                                        <a
                                            className="dep__autorNome"
                                            href={item.autorUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {item.autor}
                                        </a>
                                    ) : (
                                        <strong className="dep__autorNome">{item.autor}</strong>
                                    )}

                                    <span className="dep__quando">{item.quando}</span>
                                </div>

                                {item.url && (
                                    <a
                                        className="dep__link dep__linkCard"
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Ver no Google Maps
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}

            <div className="dep__rodape">
                {api && <span>Avaliações ordenadas por relevância, conforme o Google.</span>}

                <a
                    className="dep__link"
                    href={perfilUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Ver todas no Google Maps
                </a>

                {api && <span translate="no">Google Maps</span>}
            </div>
        </section>
    )
}