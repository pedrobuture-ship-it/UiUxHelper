import { SubNav } from '@primer/react'
import { useState, type ComponentProps } from 'react'
import { jsx, line, propTable } from '../../code'
import { range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const labels = ['Abertos', 'Fechados', 'Meus', 'Recentes']

function Demo({ values }: { values: Values }) {
  const [current, setCurrent] = useState(labels[0])
  return (
    <SubNav aria-label="Filtro">
      <SubNav.Links>
        {labels.slice(0, Number(values.count)).map((label) => (
          <SubNav.Link key={label} href="#/primer/subnav" selected={current === label} onClick={(e) => (e.preventDefault(), setCurrent(label))}>
            {label}
          </SubNav.Link>
        ))}
      </SubNav.Links>
    </SubNav>
  )
}

const doc: ComponentDoc = {
  controls: [range('count', 'Quantidade', 3, [2, 4, 1], { prop: false })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Navegação secundária, em botões juntos, dentro de uma seção." tips={['Fica abaixo da navegação principal, nunca no lugar dela.', 'Para visões do mesmo conteúdo, veja SegmentedControl.']} />,
  code: (v) =>
    example({
      imports: ['SubNav'],
      body: jsx('SubNav', [{ text: 'aria-label="Filtro"' }], [
        line('<SubNav.Links>'),
        ...labels.slice(0, Number(v.count)).map((l, i) => line(`  <SubNav.Link href="?f=${i}"${i ? '' : ' selected'}>${l}</SubNav.Link>`, 'count')),
        line('</SubNav.Links>'),
      ]),
    }),
  props: propTable<ComponentProps<typeof SubNav.Link>>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino (em Link).' },
    { name: 'selected', type: 'boolean', default: '—', description: 'Item atual (em Link).' },
  ]),
}
export default doc
