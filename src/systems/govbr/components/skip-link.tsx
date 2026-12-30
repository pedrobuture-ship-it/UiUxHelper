import { useRef } from 'react'
import { BrButton, BrSkipLink, type BrSkipLinkProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const data = [
  { link: '#conteudo', label: 'Ir para o conteúdo' },
  { link: '#menu', label: 'Ir para o menu' },
  { link: '#busca', label: 'Ir para a busca' },
]

function Demo({ values }: { values: Values }) {
  const box = useRef<HTMLDivElement>(null)
  return (
    <div ref={box} style={{ width: '100%' }}>
      <NoNavigation className="gv-box" style={{ height: 150, overflow: 'hidden' }}>
        <BrSkipLink data={data} full={values.full as boolean} />
        <p style={{ margin: '70px 16px 0' }}>Os atalhos ficam escondidos até receber o foco do teclado.</p>
      </NoNavigation>
      <p style={{ textAlign: 'center', marginTop: 12 }}>
        <BrButton secondary size="small" onClick={() => box.current?.querySelector('a')?.focus()}>
          Focar o primeiro atalho
        </BrButton>
      </p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [bool('full', 'Barra inteira', false, { hint: 'Mostra todos os atalhos de uma vez.' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Atalhos para <b>pular direto ao conteúdo</b>, sem atravessar menu e cabeçalho com a tecla Tab. É um item de acessibilidade obrigatório.
        </>
      }
      sections={[
        {
          title: 'Posição',
          good: { caption: 'Primeiro elemento focável da página.', node: <p>Tab → "Ir para o conteúdo"</p> },
          bad: { caption: 'Depois de trinta links já não serve.', node: <p>Tab ×30 → "Ir para o conteúdo"</p> },
        },
      ]}
      tips={['Poucos destinos: conteúdo, menu e busca.', 'O número ao lado de cada um é a tecla de acesso.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrSkipLink'],
      body: jsx('BrSkipLink', [{ text: "data={[{ link: '#conteudo', label: 'Ir para o conteúdo' }]}" }, flag('full', v.full)]),
    }),
  props: propTable<BrSkipLinkProps>()([
    { name: 'data', type: '{ link, label }[]', default: '—', description: 'Destinos.' },
    { name: 'full', type: 'boolean', default: 'false', description: 'Barra com todos.' },
  ]),
}

export default doc
