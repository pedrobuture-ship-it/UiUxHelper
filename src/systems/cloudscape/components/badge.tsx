import Badge, { type BadgeProps } from '@cloudscape-design/components/badge'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { propTable } from '../../code'
import { select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const colors: [NonNullable<BadgeProps['color']>, string][] = [
  ['grey', 'Cinza'],
  ['blue', 'Azul'],
  ['green', 'Verde'],
  ['red', 'Vermelho'],
  ['severity-critical', 'Gravidade crítica'],
  ['severity-high', 'Gravidade alta'],
  ['severity-medium', 'Gravidade média'],
  ['severity-low', 'Gravidade baixa'],
  ['severity-neutral', 'Gravidade neutra'],
]

function Demo({ values }: { values: Values }) {
  return <Badge color={values.color as BadgeProps['color']}>{String(values.text)}</Badge>
}

const doc: ComponentDoc = {
  controls: [select('color', 'Cor', 'blue', colors), txt('text', 'Texto', 'Nova', { prop: 'children' })],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Rótulo pequeno para <b>classificar</b> um item, contar ou indicar gravidade. Fica junto do que descreve.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Um rótulo que distingue o item.', node: <Demo values={{ color: 'blue', text: 'Nova' }} /> },
          bad: {
            caption: 'Muitas cores ao mesmo tempo não destacam nada.',
            node: (
              <SpaceBetween direction="horizontal" size="xs">
                <Badge color="blue">Nova</Badge>
                <Badge color="green">Ativa</Badge>
                <Badge color="red">Urgente</Badge>
                <Badge>Sul</Badge>
              </SpaceBetween>
            ),
          },
        },
      ]}
      tips={['Para estados de um processo, use Status indicator.', 'A cor não pode ser a única pista: o texto precisa dizer.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Badge'],
      body: ['<Badge', on('color', v.color !== 'grey', `  color="${v.color}"`), '>', `  {${JSON.stringify(v.text)}}`, '</Badge>'],
    }),
  props: propTable<BadgeProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto ou número.' },
    { name: 'color', type: "'grey' | 'blue' | 'green' | 'red' | 'severity-…'", default: "'grey'", description: 'Cor.' },
  ]),
}

export default doc
