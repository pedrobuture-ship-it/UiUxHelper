import { Cards, Copy, Section, Segmented, Table } from '../../page'
import { useState } from 'react'
import type { PageDoc } from '../../types'

const families = {
  Azul: [
    ['blue-warm-vivid-5', '#edf5ff'], ['blue-warm-vivid-10', '#d4e5ff'], ['blue-warm-vivid-20', '#adcdff'], ['blue-warm-vivid-30', '#81aefc'], ['blue-warm-vivid-40', '#5992ed'],
    ['blue-warm-vivid-50', '#2670e8'], ['blue-warm-vivid-60', '#155bcb'], ['blue-warm-vivid-70', '#1351b4'], ['blue-warm-vivid-80', '#0c326f'], ['blue-warm-vivid-90', '#071d41'],
  ],
  Cinza: [
    ['pure-0', '#ffffff'], ['gray-2', '#f8f8f8'], ['gray-5', '#f0f0f0'], ['gray-10', '#e6e6e6'], ['gray-20', '#cccccc'],
    ['gray-40', '#888888'], ['gray-60', '#636363'], ['gray-80', '#333333'], ['gray-90', '#1b1b1b'], ['pure-100', '#000000'],
  ],
  Aviso: [
    ['green-cool-vivid-50', '#168821'], ['yellow-vivid-20', '#ffcd07'], ['red-vivid-50', '#e52207'], ['blue-warm-vivid-60', '#155bcb'], ['gold-vivid-40', '#c2850c'],
  ],
}
type Family = keyof typeof families

const roles = [
  ['--interactive', 'blue-warm-vivid-70', 'Links e controles'],
  ['--visited', 'blue-warm-vivid-80', 'Link visitado'],
  ['--color', 'gray-80', 'Texto'],
  ['--background', 'pure-0', 'Fundo'],
  ['--background-alternative', 'gray-5', 'Fundo de apoio'],
  ['--success', 'green-cool-vivid-50', 'Deu certo'],
  ['--warning', 'yellow-vivid-20', 'Atenção'],
  ['--danger', 'red-vivid-50', 'Erro'],
  ['--info', 'blue-warm-vivid-60', 'Informação'],
  ['--focus-color', 'gold-vivid-40', 'Contorno de foco'],
]

function Page() {
  const [family, setFamily] = useState<Family>('Azul')

  return (
    <>
      <p>
        O azul <b>Blue Warm Vivid</b> identifica o governo federal. A cor mostra o que é interativo, o estado das coisas e
        a hierarquia, nunca como único sinal.
      </p>

      <Section title="Quatro funções">
        <Cards
          items={[
            { title: 'Superfície', text: 'Fundos de página e de componentes.' },
            { title: 'Leitura', text: 'Texto e ícones.' },
            { title: 'Interativa', text: 'O que responde a clique.' },
            { title: 'Feedback', text: 'Sucesso, atenção, erro e informação.' },
          ]}
        />
      </Section>

      <Section title="Paleta">
        <p>Clique para copiar o nome da variável.</p>
        <Segmented label="Família" value={family} options={Object.keys(families) as Family[]} onChange={setFamily} />
        <div className="colors">
          {families[family].map(([name, value]) => (
            <Copy key={name} text={`var(--${name})`} className="color">
              <span style={{ background: value }} />
              <b>{name}</b>
              <code>{value}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Papéis (fundo claro)">
        <Table head={['Variável', 'Vale', 'Uso']} rows={roles.map(([name, value, use]) => [<code>{name}</code>, value, use])} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/cores' }

export default page
