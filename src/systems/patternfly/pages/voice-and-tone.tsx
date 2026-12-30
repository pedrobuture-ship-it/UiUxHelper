import { Alert } from '@patternfly/react-core'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const situations = {
  'tarefa feita': { variant: 'success', label: 'Sucesso:', title: 'Cluster criado', text: 'Ele já pode receber seus primeiros projetos.', tone: 'Apoio, sem festa.' },
  'falha': { variant: 'danger', label: 'Erro:', title: 'O cluster não foi criado', text: 'A cota da região acabou. Para continuar, escolha outra região.', tone: 'Profissional e direto.' },
  'cobrança': { variant: 'warning', label: 'Atenção:', title: 'Pagamento em atraso', text: 'A fatura de março venceu. Pague até dia 30 para manter o acesso.', tone: 'Informativo e profissional.' },
  'primeira visita': { variant: 'info', label: 'Informação:', title: 'Vamos conhecer o painel?', text: 'Em 2 minutos você vê onde acompanhar seus projetos.', tone: 'Informativo e acolhedor.' },
} as const

function Page() {
  const [situation, setSituation] = useState<keyof typeof situations>('falha')
  const s = situations[situation]

  return (
    <>
      <p>
        <b>Voz</b> é a personalidade, e não muda. <b>Tom</b> é como ela se ajusta ao momento. <b>Estilo</b> é o uso de
        gramática e pontuação.
      </p>

      <Section title="A voz da Red Hat na interface">
        <Cards
          items={[
            { title: 'Amigável', text: 'Prestativa sem arrogância. Claro, curto, como se fala, com mais capricho.' },
            { title: 'Acessível', text: 'Autêntica e aberta a mudar. Diga o que quer dizer, sem jargão.' },
            { title: 'Colaborativa', text: 'Aberta e organizada. Inclua todo mundo; fale “você” e use voz ativa.' },
            { title: 'Inventiva', text: 'Ousada com equilíbrio. Confiança simples; nunca piada à custa de quem usa.' },
          ]}
        />
        <p>Se o seu produto é de outra organização, defina a sua voz da mesma forma.</p>
      </Section>

      <Section title="O tom muda">
        <p>Pergunte: do que a pessoa precisa agora, no que está pensando e como se sente?</p>
        <Segmented label="Situação" value={situation} options={Object.keys(situations) as (keyof typeof situations)[]} onChange={setSituation} />
        <Alert variant={s.variant} variantLabel={s.label} isInline title={s.title} component="p">
          {s.text}
        </Alert>
        <p>
          <b>Tom:</b> {s.tone}
        </p>
      </Section>

      <Section title="Fora do produto">
        <Table
          head={['Situação', 'Tom']}
          rows={[
            ['Post sobre um evento', 'Descontraído.'],
            ['Post sobre um atraso ou falha', 'Profissional.'],
            ['E-mail de pagamento vencido', 'Informativo e profissional.'],
            ['Guiar numa tela nova', 'Informativo e acolhedor.'],
          ]}
        />
        <Points items={['Mostre a voz escrevendo; não anuncie que você é amigável.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/content-design/brand-voice-and-tone' }

export default page
