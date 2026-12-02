import { Resend } from 'resend'

const DESTINO_NOTIFICACAO = 'acsales.pr@gmail.com'
const REMETENTE = 'Site GC Solar <onboarding@resend.dev>'

type DadosLead = {
    nome: string
    email: string
    telefone: string
    consumo: string
    distribuidora: string
    padraoEntrada: string
    cep: string
    estado: string
    cidade: string
}

function escapar(valor: string): string {
    return valor
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

export async function notificarLead(dados: DadosLead): Promise<void> {

    console.log('Enviando notificação de lead por e-mail...')

    const chave = process.env.API_KEY_EMAIL

    if (!chave) {
        console.error('API_KEY_EMAIL não configurada')
        return
    }

    const resend = new Resend(chave)

    const linhas: Array<[string, string]> = [
        ['Nome', dados.nome],
        ['E-mail', dados.email],
        ['Telefone', dados.telefone],
        ['Consumo médio', `${dados.consumo} kWh`],
        ['Distribuidora', dados.distribuidora],
        ['Padrão de entrada', dados.padraoEntrada],
        ['Cidade/UF', `${dados.cidade}/${dados.estado}`],
        ['CEP', dados.cep],
    ]

    const html = `
        <h2>Nova solicitação de orçamento</h2>
        <table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
            ${linhas
            .map(
                ([rotulo, valor]) =>
                    `<tr><td style="border-bottom:1px solid #eee;color:#666">${escapar(rotulo)}</td>` +
                    `<td style="border-bottom:1px solid #eee"><strong>${escapar(valor)}</strong></td></tr>`,
            )
            .join('')}
        </table>
        <p style="font-family:sans-serif;font-size:12px;color:#888">
            Consentimento LGPD registrado em ${new Date().toISOString()}.
        </p>
    `

    try {
        const { error } = await resend.emails.send({
            from: REMETENTE,
            to: [DESTINO_NOTIFICACAO],
            replyTo: dados.email,
            subject: `Novo orçamento — ${dados.nome} (${dados.cidade}/${dados.estado})`,
            html,
        })

        if (error) {
            console.error('Resend recusou o envio', error)
        }
    } catch (erro) {
        console.error('Falha ao enviar e-mail pelo Resend', erro)
    }
}