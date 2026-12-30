import { Breadcrumbs } from '@primer/react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Breadcrumbs>

const path = ['projetos', 'site', 'src', 'systems', 'primer', 'index.ts']

const doc: ComponentDoc = {
  controls: [
    range('depth', 'Níveis', 4, [2, 6, 1], { prop: false }),
    choice('overflow', 'Quando não cabe', 'wrap', [['wrap', 'Quebra linha'], ['menu', 'Menu'], ['menu-with-root', 'Menu com raiz']]),
    choice('variant', 'Espaçamento', 'normal', [['normal', 'Normal'], ['spacious', 'Amplo']]),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(420px, 100%)' }}>
      <Breadcrumbs key={`${values.depth}-${values.overflow}`} overflow={values.overflow as Props['overflow']} variant={values.variant as Props['variant']}>
        {path.slice(0, Number(values.depth)).map((name, i) => (
          <Breadcrumbs.Item key={name} href="#/primer/breadcrumbs" selected={i === Number(values.depth) - 1}>
            {name}
          </Breadcrumbs.Item>
        ))}
      </Breadcrumbs>
    </div>
  ),
  Usage: () => <Usage intro="O caminho até a página atual, para voltar a qualquer nível acima." tips={['O último item é a página atual, marcado com selected.', 'Não substitui a navegação principal.']} />,
  code: (v) => {
    const depth = Number(v.depth)
    return example({
      imports: ['Breadcrumbs'],
      body: jsx('Breadcrumbs', [str('overflow', v.overflow, 'wrap'), str('variant', v.variant, 'normal')], path.slice(0, depth).map((name, i) => line(`<Breadcrumbs.Item href="/${name}"${i === depth - 1 ? ' selected' : ''}>${name}</Breadcrumbs.Item>`, 'depth'))),
    })
  },
  props: propTable<Props>()([
    { name: 'overflow', type: "'wrap' | 'menu' | 'menu-with-root'", default: "'wrap'", description: 'O que fazer sem espaço.' },
    { name: 'variant', type: "'normal' | 'spacious'", default: "'normal'", description: 'Espaçamento.' },
  ]),
}
export default doc
