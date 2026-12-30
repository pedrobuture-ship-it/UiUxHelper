import * as icons from 'baseui/icon'
import { useState, type ComponentType } from 'react'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const names = Object.keys(icons).filter((n) => !/^(Icon|Styled|getSvgStyles|default)|Spinner|Blank/.test(n)) as (keyof typeof icons)[]
type Glyph = ComponentType<{ size?: number; title?: string; color?: string }>
const glyph = (name: unknown) => icons[name as keyof typeof icons] as Glyph

function All() {
  const [copied, setCopied] = useState('')
  return (
    <div className="row" style={{ flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {names.map((n) => {
        const I = glyph(n)
        return (
          <button key={n} type="button" className="again" title={n} aria-label={`Copiar ${n}`} onClick={() => navigator.clipboard.writeText(`import { ${n} } from 'baseui/icon'`).then(() => setCopied(n))}>
            <I size={20} />
          </button>
        )
      })}
      <p role="status" style={{ width: '100%', textAlign: 'center' }}>
        {copied ? `Import de ${copied} copiado.` : `${names.length} ícones. Clique para copiar o import.`}
      </p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('name', 'Ícone', 'Search', names, { prop: false }),
    choice('size', 'Tamanho', '24', [['16', '16'], ['24', '24'], ['48', '48']]),
    bool('accent', 'Cor de destaque', false, { prop: 'color' }),
    bool('all', 'Ver todos', false, { prop: false }),
  ],
  Preview: ({ values }) => {
    const I = glyph(values.name)
    return values.all ? <All /> : <I size={Number(values.size)} title={String(values.name)} color={values.accent ? '#276ef1' : undefined} />
  },
  Usage: () => <Usage intro="O Base Web traz um conjunto enxuto de ícones, usados pelos próprios componentes. Herdam a cor do texto." tips={['Com texto ao lado, o ícone é enfeite; sozinho, dê um title ou um aria-label.', 'Para desenhos próprios, envolva o SVG no componente Icon.']} />,
  code: (v) =>
    example({
      from: 'icon',
      imports: [String(v.name)],
      body: jsx(String(v.name), [str('size', v.size, undefined), str('name', v.name, String(v.name), 'title'), flag('accent', v.accent, 'color="#276ef1"')]),
    }),
  props: propTable<{ size?: string; color?: string; title?: string }>()([
    { name: 'size', type: 'número ou escala', default: "'scale600'", description: 'Lado do ícone.' },
    { name: 'color', type: 'string', default: 'a do texto', description: 'Cor.' },
    { name: 'title', type: 'string', default: 'nome do ícone', description: 'Nome para leitores de tela.' },
  ]),
}
export default doc
