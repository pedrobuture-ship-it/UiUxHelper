import type { ComponentProps } from 'react'
import { BrButton, BrTooltip } from '@govbr-ds/react-components'
import { jsx, line, propTable, str, indent } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type TooltipProps = ComponentProps<typeof BrTooltip>

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Número do protocolo'),
    txt('subtitle', 'Complemento', 'Está no e-mail de confirmação.'),
    choice('place', 'Posição', 'top', [
      ['top', 'Acima'],
      ['right', 'Direita'],
      ['bottom', 'Abaixo'],
      ['left', 'Esquerda'],
    ]),
  ],
  // A biblioteca liga o balão ao elemento na montagem; a chave remonta quando a posição muda.
  Preview: ({ values }: { values: Values }) => (
    <div key={String(values.place)}>
      <BrTooltip title={String(values.title)} subtitle={String(values.subtitle) || undefined} place={values.place as TooltipProps['place']}>
        <BrButton circle icon="question" secondary aria-label="Ajuda" />
      </BrTooltip>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Tooltip dá um <b>esclarecimento curto</b> quando a pessoa passa o mouse ou foca um elemento. O que for essencial deve ficar visível na tela.
        </>
      }
      sections={[
        {
          title: 'O que colocar',
          good: {
            caption: 'Um complemento ao que já se entende.',
            node: (
              <div>
                <BrTooltip title="Baixar comprovante em PDF">
                  <BrButton circle icon="download" secondary aria-label="Baixar comprovante" />
                </BrTooltip>
              </div>
            ),
          },
          bad: { caption: 'Instrução necessária escondida: em tela de toque ninguém a vê.', node: <BrButton circle icon="exclamation" secondary aria-label="Regras da senha" /> },
        },
      ]}
      tips={['Uma frase.', 'Não coloque links nem botões dentro.', 'Passe o mouse sobre os botões acima para ver o balão.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrButton', 'BrTooltip'],
      body: jsx('BrTooltip', [str('title', v.title), !!v.subtitle && str('subtitle', v.subtitle), str('place', v.place, 'bottom')], indent([line('<BrButton circle icon="question" aria-label="Ajuda" />')], 0)),
    }),
  props: propTable<TooltipProps>()([
    { name: 'title', type: 'ReactNode', default: '—', description: 'Texto principal do balão.' },
    { name: 'subtitle', type: 'ReactNode', default: '—', description: 'Complemento, menor.' },
    { name: 'place', type: "'top' | 'right' | 'bottom' | 'left'", default: "'bottom'", description: 'Lado em que o balão aparece.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O elemento que dispara o balão.' },
  ]),
}

export default doc
