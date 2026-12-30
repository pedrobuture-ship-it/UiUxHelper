import Button from '@cloudscape-design/components/button'
import Tooltip, { type TooltipProps } from '@cloudscape-design/components/tooltip'
import { useRef, useState } from 'react'
import { line, propTable } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  const target = useRef<HTMLSpanElement>(null)
  const [show, setShow] = useState(false)
  return (
    <span ref={target} onPointerEnter={() => setShow(true)} onPointerLeave={() => setShow(false)} onFocus={() => setShow(true)} onBlur={() => setShow(false)}>
      <Button variant="icon" iconName="refresh" ariaLabel={String(values.content)} />
      {show && <Tooltip content={String(values.content)} position={values.position as TooltipProps['position']} getTrack={() => target.current} onEscape={() => setShow(false)} />}
    </span>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('position', 'Posição', 'top', [
      ['top', 'Acima', 'O padrão.'],
      ['right', 'Direita', 'Ao lado.'],
      ['bottom', 'Abaixo', 'Sob o elemento.'],
      ['left', 'Esquerda', 'Antes dele.'],
    ]),
    txt('content', 'Texto', 'Atualizar a lista'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma dica curta que aparece ao <b>passar o mouse ou focar</b>: o nome de um ícone, um termo ou um texto cortado.
          Passe o mouse sobre os exemplos.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Poucas palavras.', node: <Demo values={{ content: 'Atualizar a lista' }} /> },
          bad: { caption: 'Instrução longa e necessária não cabe numa dica.', node: <Demo values={{ content: 'Antes de atualizar, salve o filtro, senão a seleção é perdida e será preciso refazer a busca.' }} /> },
        },
      ]}
      tips={['Nada essencial pode depender da dica.', 'Feche com Esc.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tooltip', 'Button'],
      extraImports: ["import { useRef, useState } from 'react'"],
      setup: ['const target = useRef<HTMLSpanElement>(null)', 'const [show, setShow] = useState(false)'],
      body: [
        '<span ref={target} onPointerEnter={() => setShow(true)} onPointerLeave={() => setShow(false)} onFocus={() => setShow(true)} onBlur={() => setShow(false)}>',
        line(`  <Button variant="icon" iconName="refresh" ariaLabel={${JSON.stringify(v.content)}} />`, 'content'),
        '  {show && (',
        '    <Tooltip',
        line(`      content={${JSON.stringify(v.content)}}`, 'content'),
        on('position', v.position !== 'top', `      position="${v.position}"`),
        '      getTrack={() => target.current}',
        '      onEscape={() => setShow(false)}',
        '    />',
        '  )}',
        '</span>',
      ],
    }),
  props: propTable<TooltipProps>()([
    { name: 'content', type: 'ReactNode', default: '—', description: 'Texto da dica.' },
    { name: 'getTrack', type: '() => HTMLElement | SVGElement | null', default: '—', description: 'Elemento a que ela se prende.' },
    { name: 'position', type: "'top' | 'right' | 'bottom' | 'left'", default: "'top'", description: 'Lado preferido.' },
    { name: 'onEscape', type: '() => void', default: '—', description: 'Tecla Esc.' },
  ]),
}

export default doc
