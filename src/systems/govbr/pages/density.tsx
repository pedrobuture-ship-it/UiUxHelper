import { BrButton, BrInput } from '@govbr-ds/react-components'
import { useState } from 'react'
import { Cards, Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

// Cuidado com os nomes: no Input, density="large" é o campo compacto e "small" o mais alto.
const levels = {
  Alta: { input: 'large', button: 'small' },
  Padrão: { input: undefined, button: undefined },
  Baixa: { input: 'small', button: 'large' },
} as const
type Level = keyof typeof levels

function Page() {
  const [level, setLevel] = useState<Level>('Padrão')

  return (
    <>
      <p>
        Densidade é quanto espaço vazio há na tela e nos componentes. <b>Alta</b> mostra mais coisa; <b>baixa</b> dá mais
        respiro.
      </p>

      <Section title="Compare">
        <Segmented label="Densidade" value={level} options={Object.keys(levels) as Level[]} onChange={setLevel} />
        <div className="stack" style={{ maxWidth: 320 }}>
          <BrInput label="Buscar serviço" density={levels[level].input} placeholder="Digite o nome" />
          <div className="row">
            <BrButton primary size={levels[level].button}>
              Buscar
            </BrButton>
          </div>
        </div>
      </Section>

      <Section title="Os três níveis">
        <Cards
          items={[
            { title: 'Padrão', text: 'O recomendado de cada componente.' },
            { title: 'Alta', text: 'Um degrau abaixo na escala. Para tabelas e telas de trabalho.' },
            { title: 'Baixa', text: 'Um degrau acima. Para toque e leitura tranquila.' },
          ]}
        />
      </Section>

      <Section title="Como ajustar">
        <Points
          items={[
            'Pelo espaço interno ou pelas dimensões, em um eixo ou nos dois.',
            'A escala anda de 4 em 4px a partir do padrão.',
            'Não aperte a área de clique abaixo do mínimo para ganhar espaço.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/padroes/design/densidade' }

export default page
