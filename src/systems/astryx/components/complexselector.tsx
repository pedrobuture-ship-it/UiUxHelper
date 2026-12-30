import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { ComplexSelector, type ComplexSelectorProps } from '@astryxdesign/core/ComplexSelector'
import { RadioList, RadioListItem } from '@astryxdesign/core/RadioList'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

const plans = [
  ['Grátis', 'Até 3 pessoas'],
  ['Equipe', 'Até 20 pessoas'],
  ['Empresa', 'Sem limite'],
] as const

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('Equipe')
  return (
    <div className="ax-narrow">
      <ComplexSelector
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        triggerLabel={value}
        size={values.size as Size}
        variant={values.variant as ComplexSelectorProps<string>['variant']}
      >
        {(current, onChange, close) => (
          <div style={{ display: 'grid', gap: 12, padding: 12, minWidth: 240 }}>
            <RadioList label="Plano" value={current} onChange={onChange}>
              {plans.map(([name, note]) => (
                <RadioListItem key={name} value={name} label={name} description={note} />
              ))}
            </RadioList>
            <Button label="Pronto" variant="primary" onClick={close} />
          </div>
        )}
      </ComplexSelector>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Plano'),
    choice('variant', 'Estilo', 'input', [['input', 'Campo'], ['secondary', 'Botão'], ['ghost', 'Sem fundo']]),
    sizes(),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>ComplexSelector é um campo de escolha com <b>conteúdo próprio</b> dentro: o componente cuida do gatilho, da camada e do foco.</>}
      sections={[
        {
          title: 'Precisa mesmo?',
          good: { caption: 'Opções com explicação e botão de confirmar.', node: <div>Plano ▾ · rádios com detalhes · “Pronto”</div> },
          bad: { caption: 'Uma lista de textos simples é um Selector.', node: <div>Cor ▾ · Azul, Verde, Cinza</div> },
        },
      ]}
      tips={['Chame onChange recebido por children, e close() quando a escolha terminar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'ComplexSelector', 'RadioList', 'RadioListItem'],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState('Equipe')", ''],
      body: jsx(
        'ComplexSelector',
        [...fieldLines(v), line('value={value}'), line('onChange={setValue}'), line('triggerLabel={value}'), str('variant', v.variant, 'input'), str('size', v.size, 'md')],
        [
          line('{(current, onChange, close) => ('),
          line('  <>'),
          line('    <RadioList label="Plano" value={current} onChange={onChange}>'),
          line('      <RadioListItem value="Equipe" label="Equipe" />'),
          line('      <RadioListItem value="Empresa" label="Empresa" />'),
          line('    </RadioList>'),
          line('    <Button label="Pronto" onClick={close} />'),
          line('  </>'),
          line(')}'),
        ],
      ),
    }),
  props: propTable<ComplexSelectorProps<string>>()([
    ...fieldDocs,
    { name: 'value', type: 'Value', default: '—', description: 'Valor atual.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado quando o conteúdo confirma.' },
    { name: 'children', type: '(value, onChange, close, estado) => ReactNode', default: '—', description: 'Conteúdo da camada.' },
    { name: 'triggerLabel', type: 'ReactNode', default: '—', description: 'Texto do campo fechado.' },
    { name: 'variant', type: "'input' | 'secondary' | 'ghost'", default: "'input'", description: 'Aparência do gatilho.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'placement', type: "'above' | 'below' | 'start' | 'end'", default: "'below'", description: 'Lado em que abre.' },
  ]),
}

export default doc
