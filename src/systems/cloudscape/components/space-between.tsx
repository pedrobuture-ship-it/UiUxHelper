import Button from '@cloudscape-design/components/button'
import SpaceBetween, { type SpaceBetweenProps } from '@cloudscape-design/components/space-between'
import { line, propTable } from '../../code'
import { choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const sizes: SpaceBetweenProps['size'][] = ['xxxs', 'xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl']

function Demo({ values }: { values: Values }) {
  return (
    <SpaceBetween
      size={values.size as SpaceBetweenProps['size']}
      direction={values.direction as SpaceBetweenProps['direction']}
      alignItems={values.alignItems === 'none' ? undefined : (values.alignItems as SpaceBetweenProps['alignItems'])}
    >
      <Button>Voltar</Button>
      <Button>Salvar rascunho</Button>
      <Button variant="primary">Publicar</Button>
    </SpaceBetween>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('size', 'Tamanho', 'xs', sizes.map((s) => [s, s])),
    choice('direction', 'Direção', 'horizontal', [
      ['horizontal', 'Horizontal', 'Lado a lado.'],
      ['vertical', 'Vertical', 'Empilhados.'],
    ]),
    select('alignItems', 'Alinhamento', 'none', [['none', 'Padrão'], ['start', 'Início'], ['center', 'Centro'], ['end', 'Fim']]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Coloca o <b>mesmo espaço</b> entre elementos vizinhos usando a escala do sistema, sem margens escritas à mão.
        </>
      }
      sections={[
        {
          title: 'Proximidade',
          good: { caption: 'Botões relacionados ficam próximos.', node: <Demo values={{ size: 'xs', direction: 'horizontal', alignItems: 'none' }} /> },
          bad: { caption: 'Espaço grande demais desfaz o grupo.', node: <Demo values={{ size: 'xxl', direction: 'horizontal', alignItems: 'none' }} /> },
        },
      ]}
      tips={['Na horizontal, os itens quebram para a linha seguinte quando não cabem.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SpaceBetween', 'Button'],
      body: [
        '<SpaceBetween',
        line(`  size="${v.size}"`, 'size'),
        on('direction', v.direction !== 'vertical', `  direction="${v.direction}"`),
        on('alignItems', v.alignItems !== 'none', `  alignItems="${v.alignItems}"`),
        '>',
        '  <Button>Voltar</Button>',
        '  <Button>Salvar rascunho</Button>',
        '  <Button variant="primary">Publicar</Button>',
        '</SpaceBetween>',
      ],
    }),
  props: propTable<SpaceBetweenProps>()([
    { name: 'size', type: "'xxxs' | 'xxs' | 'xs' | 's' | 'm' | 'l' | 'xl' | 'xxl'", default: '—', description: 'Espaço entre os itens.' },
    { name: 'direction', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Sentido.' },
    { name: 'alignItems', type: "'start' | 'center' | 'end'", default: '—', description: 'Alinhamento no outro eixo.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Os elementos.' },
  ]),
}

export default doc
