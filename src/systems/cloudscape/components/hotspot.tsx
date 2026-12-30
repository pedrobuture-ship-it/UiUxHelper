import Hotspot, { type HotspotProps } from '@cloudscape-design/components/hotspot'
import { line, propTable } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { Guided } from '../guided'
import { example, on } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('side', 'Lado do ícone', 'right', [
      ['right', 'Direita', 'Depois do elemento.'],
      ['left', 'Esquerda', 'Antes dele.'],
    ]),
    choice('direction', 'Direção da dica', 'top', [
      ['top', 'Acima', 'O padrão.'],
      ['bottom', 'Abaixo', 'Sob o ícone.'],
      ['left', 'Esquerda', 'À esquerda.'],
      ['right', 'Direita', 'À direita.'],
    ]),
  ],
  Preview: ({ values }) => (
    <div className="cs-field">
      <Guided side={values.side as HotspotProps['side']} direction={values.direction as HotspotProps['direction']} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Marca <b>onde um passo do tutorial acontece</b>. O ícone só aparece enquanto o tutorial está em andamento.
        </>
      }
      sections={[
        {
          title: 'Onde pôr',
          good: { caption: 'Junto de um elemento que a pessoa pode usar.', node: <Guided /> },
          bad: { caption: 'Fora de um tutorial, não há ícone nenhum.', node: <Guided started={false} /> },
        },
      ]}
      tips={['Não coloque ao lado de elementos desativados.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Hotspot', 'Button'],
      setup: ['// Precisa estar dentro de um AnnotationContext com um tutorial em andamento.'],
      body: [
        '<Hotspot',
        line('  hotspotId="criar"'),
        on('side', v.side !== 'right', `  side="${v.side}"`),
        on('direction', v.direction !== 'top', `  direction="${v.direction}"`),
        '>',
        '  <Button variant="primary">Criar fila</Button>',
        '</Hotspot>',
      ],
    }),
  props: propTable<HotspotProps>()([
    { name: 'hotspotId', type: 'string', default: '—', description: 'Liga ao passo do tutorial.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Elemento marcado.' },
    { name: 'side', type: "'left' | 'right'", default: "'right'", description: 'Lado do ícone.' },
    { name: 'direction', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Para onde a dica abre.' },
  ]),
}

export default doc
