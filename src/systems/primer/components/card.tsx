import { Card } from '@primer/react/experimental'
import { RepoIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof Card>

const doc: ComponentDoc = {
  controls: [
    choice('padding', 'Margem interna', 'normal', [['condensed', 'Pequena'], ['normal', 'Normal'], ['spacious', 'Grande']]),
    choice('layout', 'Arranjo', 'default', [['default', 'Padrão'], ['compact', 'Compacto']]),
    choice('radius', 'Cantos', 'large', [['medium', 'Médios'], ['large', 'Grandes']], { prop: 'borderRadius' }),
    bool('shadow', 'Sombra', true),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(300px, 100%)', textAlign: 'left' }}>
      <Card padding={values.padding as Props['padding']} layout={values.layout as Props['layout']} borderRadius={values.radius as Props['borderRadius']} shadow={values.shadow as boolean}>
        <Card.Icon icon={RepoIcon} />
        <Card.Heading>design-system</Card.Heading>
        <Card.Description>Componentes e tokens compartilhados.</Card.Description>
        <Card.Metadata>Atualizado ontem</Card.Metadata>
      </Card>
    </div>
  ),
  Usage: () => <Usage intro="Um bloco que resume um item: ícone ou imagem, título, descrição e metadados." tips={['Experimental: importe de @primer/react/experimental.', 'Numa grade, mantenha todos com a mesma estrutura.']} />,
  code: (v) =>
    example({
      from: '@primer/react/experimental',
      imports: ['Card'],
      body: jsx('Card', [str('padding', v.padding, 'normal'), str('layout', v.layout, 'default'), str('radius', v.radius, 'large', 'borderRadius'), !v.shadow && { key: 'shadow', text: 'shadow={false}' }], [
        line('<Card.Heading>design-system</Card.Heading>'),
        line('<Card.Description>Componentes e tokens.</Card.Description>'),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'padding', type: "'none' | 'condensed' | 'normal' | 'spacious'", default: "'normal'", description: 'Margem interna.' },
    { name: 'layout', type: "'default' | 'compact'", default: "'default'", description: 'Arranjo do conteúdo.' },
    { name: 'borderRadius', type: "'medium' | 'large'", default: "'large'", description: 'Cantos.' },
    { name: 'shadow', type: 'boolean', default: 'true', description: 'Sombra.' },
    { name: 'as', type: "'div' | 'section'", default: "'div'", description: 'A tag gerada.' },
  ]),
}
export default doc
