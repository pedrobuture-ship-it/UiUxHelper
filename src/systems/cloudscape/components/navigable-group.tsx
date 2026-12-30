import Button from '@cloudscape-design/components/button'
import NavigableGroup, { type NavigableGroupProps } from '@cloudscape-design/components/navigable-group'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { line, propTable } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const actions = [
  ['bold', 'edit', 'Editar'],
  ['copy', 'copy', 'Copiar'],
  ['remove', 'remove', 'Remover'],
] as const

function Demo({ values }: { values: Values }) {
  const horizontal = values.direction !== 'vertical'
  return (
    <NavigableGroup navigationDirection={values.direction as NavigableGroupProps['navigationDirection']} getItemKey={(el) => el.dataset.itemid!}>
      <SpaceBetween direction={horizontal ? 'horizontal' : 'vertical'} size="xs">
        {actions.map(([id, icon, label]) => (
          <Button key={id} iconName={icon} data-testid={id} nativeButtonAttributes={{ 'data-itemid': id }}>
            {label}
          </Button>
        ))}
      </SpaceBetween>
    </NavigableGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('direction', 'Setas que navegam', 'horizontal', [
      ['horizontal', 'Esquerda e direita'],
      ['vertical', 'Cima e baixo'],
      ['both', 'Todas'],
    ], { prop: 'navigationDirection' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Vários controles viram <b>uma só parada de Tab</b>; dentro do grupo, as setas movem o foco. Teste com o teclado.
        </>
      }
      sections={[
        {
          title: 'Direção',
          good: { caption: 'Botões em linha, setas laterais.', node: <Demo values={{ direction: 'horizontal' }} /> },
          bad: { caption: 'Setas que não seguem o desenho confundem: aqui, lista em coluna.', node: <Demo values={{ direction: 'vertical' }} /> },
        },
      ]}
      tips={['Use dentro dele apenas Button, Button dropdown, Toggle button e Link.', 'Cada item precisa de uma chave estável, devolvida por getItemKey.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['NavigableGroup', 'Button', 'SpaceBetween'],
      body: [
        '<NavigableGroup',
        line(`  navigationDirection="${v.direction}"`, 'direction'),
        '  getItemKey={(element) => element.dataset.itemid!}',
        '>',
        line(`  <SpaceBetween direction="${v.direction === 'vertical' ? 'vertical' : 'horizontal'}" size="xs">`, v.direction === 'vertical' ? 'direction' : undefined),
        "    <Button nativeButtonAttributes={{ 'data-itemid': 'editar' }}>Editar</Button>",
        "    <Button nativeButtonAttributes={{ 'data-itemid': 'copiar' }}>Copiar</Button>",
        '  </SpaceBetween>',
        '</NavigableGroup>',
      ],
    }),
  props: propTable<NavigableGroupProps>()([
    { name: 'getItemKey', type: '(element) => string', default: '—', description: 'Chave de cada item navegável.' },
    { name: 'navigationDirection', type: "'horizontal' | 'vertical' | 'both'", default: '—', description: 'Quais setas movem o foco.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Os controles.' },
  ]),
}

export default doc
