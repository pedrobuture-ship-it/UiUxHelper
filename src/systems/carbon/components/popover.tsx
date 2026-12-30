import { Button, Popover, PopoverContent, type PopoverProps } from '@carbon/react'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} autoAlign align={values.align as PopoverProps<'span'>['align']} caret={values.caret as boolean} dropShadow={values.dropShadow as boolean} highContrast={values.highContrast as boolean} onRequestClose={() => setOpen(false)}>
      <Button kind="tertiary" aria-expanded={open} onClick={() => setOpen((o) => !o)}>Filtros</Button>
      <PopoverContent>
        <div className="stack" style={{ padding: 16, width: 200, textAlign: 'left' }}>
          <strong>Filtros</strong>
          <span>Conteúdo livre: campos, texto, ações.</span>
        </div>
      </PopoverContent>
    </Popover>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('align', 'Posição', 'bottom', [['top', 'Acima'], ['bottom', 'Abaixo'], ['left', 'Esquerda'], ['right', 'Direita']]),
    bool('caret', 'Bico', true),
    bool('dropShadow', 'Sombra', true),
    bool('highContrast', 'Invertido'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="A camada flutuante básica, sobre a qual dica, menus e listas são feitos. Use quando nenhum deles serve." tips={['Você controla a abertura.', 'Para explicar um termo, Toggletip; para nomear um ícone, Tooltip.']} />,
  code: (v) => example({ imports: ['Button', 'Popover', 'PopoverContent'], extraImports: [{ text: "import { useState } from 'react'" }], setup: [line('const [open, setOpen] = useState(false)')], body: jsx('Popover', [{ text: 'open={open}' }, str('align', v.align, 'bottom'), flag('caret', v.caret), flag('dropShadow', v.dropShadow), flag('highContrast', v.highContrast), { text: 'onRequestClose={() => setOpen(false)}' }], [line('<Button onClick={() => setOpen(!open)}>Filtros</Button>'), line('<PopoverContent>Conteúdo</PopoverContent>')]) }),
  props: propTable<PopoverProps<'span'>>()([
    { name: 'open', type: 'boolean', default: 'obrigatório', description: 'Aberto.' },
    { name: 'align', type: 'PopoverAlignment', default: "'bottom'", description: 'Posição.' },
    { name: 'caret', type: 'boolean', default: 'true', description: 'Seta apontando.' },
    { name: 'dropShadow', type: 'boolean', default: 'true', description: 'Sombra.' },
    { name: 'highContrast', type: 'boolean', default: 'false', description: 'Cores invertidas.' },
    { name: 'autoAlign', type: 'boolean', default: 'false', description: 'Reposiciona para caber.' },
    { name: 'onRequestClose', type: '() => void', default: '—', description: 'Clique fora.' },
  ]),
}
export default doc
