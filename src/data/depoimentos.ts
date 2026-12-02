// src/data/depoimentos.ts

export type Depoimento = {
    id: string
    /** Trecho da avaliação no Google. Exibido como citação, não como texto integral. */
    texto: string
    nota: 1 | 2 | 3 | 4 | 5
}

export type ResumoAvaliacoes = {
    nota: number
    total: number
    perfilUrl: string
    /** Mês da última conferência manual dos dados, exibido na seção. */
    atualizadoEm: string
}

/*
export const resumoAvaliacoes: ResumoAvaliacoes = {
    nota: 5,
    total: 51,
    perfilUrl:
        'https://www.google.com/maps/place/GC+SOLAR+CIANORTE/@-23.6556937,-52.6254045,15z',
    atualizadoEm: '2026-12',
}
*/

export const resumoAvaliacoes: ResumoAvaliacoes = {
    nota: 5,
    total: 51,
    // URL integral do perfil. NÃO remover os trechos "!1s0x..." (identificador do
    // local) nem o "data=!4m...": sem eles o Maps abre o mapa sem o painel.
    perfilUrl:
        'https://www.google.com/maps/place/GC+SOLAR+CIANORTE/@-23.6556937,-52.6254045,15z/data=!4m10!1m2!2m1!1ssolar!3m6!1s0x94ed5b256c8d553b:0xb5e362e299a3e403!8m2!3d-23.6556937!4d-52.6147106!15sCgVzb2xhcloHIgVzb2xhcpIBFHNvbGFyX2VuZXJneV9jb21wYW55mgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJ4S1NWbFZhRTVhTVd4M1RrZDBhR05YTVZsU1NGWXpXa1JvV0ZveVl4QULgAQD6AQQIABAo!16s%2Fg%2F11nc4qwlbc?hl=pt_br',
    atualizadoEm: '2026-12',
}

/**
 * Destaques do perfil da GC Solar no Google.
 * São trechos: o Google trunca as avaliações nos cards de destaque.
 * Originais preservados em comentário para conferência com o cliente.
 */
export const depoimentos: Depoimento[] = [
    {
        id: 'negociacao-e-prazo',
        nota: 5,
        // original: "Recomendo a todos negociação super tranquila, instalação no prazo correto."
        texto:
            'Recomendo a todos. Negociação super tranquila, instalação no prazo correto.',
    },
    {
        id: 'equipe-e-contratacao',
        nota: 5,
        // original: "Excelente trabalho pessoas super educados ,vale muito apena a contratação"
        texto:
            'Excelente trabalho, pessoas super educadas. Vale muito a pena a contratação.',
    },
    {
        id: 'referencia-no-mercado',
        nota: 5,
        // original: "Referência no mercado de energia solar"
        texto: 'Referência no mercado de energia solar.',
    },
]