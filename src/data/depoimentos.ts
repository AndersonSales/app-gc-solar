export type Depoimento = {
    autor: string
    autorUrl: string | null
    autorFoto: string | null
    nota: number
    texto: string
    quando: string
    url: string | null
}

// Cole aqui avaliações reais, copiadas do perfil da GC Solar no Google.
// Nunca escreva depoimento fictício: o CDC trata como propaganda enganosa.
export const DEPOIMENTOS_MANUAIS: Depoimento[] = []