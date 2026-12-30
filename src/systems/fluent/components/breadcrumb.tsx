import { Breadcrumb, BreadcrumbButton, BreadcrumbDivider, BreadcrumbItem, type BreadcrumbProps } from '@fluentui/react-components'
import { Fragment } from 'react'
import { choice, range } from '../../controls'
import { example, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const path = ['Início', 'Serviços', 'Computadores', 'Formatação']

function Trail({ size, levels }: { size?: BreadcrumbProps['size']; levels: number }) {
  return (
    <Breadcrumb size={size} aria-label="Caminho">
      {path.slice(0, levels).map((name, i) => (
        <Fragment key={name}>
          {i > 0 && <BreadcrumbDivider />}
          <BreadcrumbItem>
            <BreadcrumbButton current={i === levels - 1}>{name}</BreadcrumbButton>
          </BreadcrumbItem>
        </Fragment>
      ))}
    </Breadcrumb>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('levels', 'Níveis', 3, [2, 4, 1], { prop: false, hint: 'O primeiro é o início; o último, a página atual.' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
  ],

  Preview: ({ values }) => <Trail size={values.size as BreadcrumbProps['size']} levels={Number(values.levels)} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Mostra <b>onde a pessoa está numa hierarquia</b>. Sempre junto de um menu lateral ou superior, nunca
          sozinho.
        </>
      }
      sections={[
        {
          title: 'O que mostrar',
          good: { caption: 'A hierarquia do site.', node: <Trail levels={3} size="small" /> },
          bad: {
            caption: 'O histórico de cliques não é um caminho.',
            node: (
              <Breadcrumb size="small" aria-label="Histórico">
                <BreadcrumbItem><BreadcrumbButton>Carrinho</BreadcrumbButton></BreadcrumbItem>
                <BreadcrumbDivider />
                <BreadcrumbItem><BreadcrumbButton>Ajuda</BreadcrumbButton></BreadcrumbItem>
                <BreadcrumbDivider />
                <BreadcrumbItem><BreadcrumbButton>Carrinho</BreadcrumbButton></BreadcrumbItem>
              </Breadcrumb>
            ),
          },
        },
      ]}
      tips={[
        'Nomes curtos, sem quebrar linha; acima de 30 caracteres, corte e mostre num tooltip.',
        'Se não couber, recolha a partir do segundo item: o primeiro e o último ficam.',
      ]}
    />
  ),

  code: (v) => {
    const levels = Number(v.levels)
    return example({
      imports: ['Breadcrumb', 'BreadcrumbButton', 'BreadcrumbDivider', 'BreadcrumbItem'],
      body: jsx(
        'Breadcrumb',
        [str('size', v.size, 'medium'), { text: 'aria-label="Caminho"' }],
        path.slice(0, levels).flatMap((name, i) => [
          ...(i > 0 ? [line('<BreadcrumbDivider />', 'levels')] : []),
          line('<BreadcrumbItem>', 'levels'),
          line(`  <BreadcrumbButton${i === levels - 1 ? ' current' : ''}>${name}</BreadcrumbButton>`, 'levels'),
          line('</BreadcrumbItem>', 'levels'),
        ]),
      ),
    })
  },

  props: propTable<BreadcrumbProps>()([
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'focusMode', type: "'arrow' | 'tab'", default: "'tab'", description: 'Como o teclado percorre os itens.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'BreadcrumbItem e BreadcrumbDivider.' },
  ]),
}

export default doc
