import { useState } from 'react'
import { Selector, type SelectorOptionType, type SelectorProps } from '@astryxdesign/core/Selector'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

const flat: SelectorOptionType[] = ['Acre', 'Bahia', 'Ceará', 'Goiás', 'Pará', 'Paraná', 'Sergipe']
const states = (...names: string[]) => names.map((value) => ({ value }))
const sections: SelectorOptionType[] = [
  { type: 'section', title: 'Norte', options: states('Acre', 'Pará') },
  { type: 'section', title: 'Nordeste', options: states('Bahia', 'Ceará', 'Sergipe') },
]

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<string | null>(null)
  return (
    <div className="ax-narrow">
      <Selector
        {...fieldProps(values)}
        options={values.sections ? sections : flat}
        value={value}
        onChange={setValue}
        placeholder={String(values.placeholder)}
        size={values.size as Size}
        variant={values.variant as SelectorProps['variant']}
        hasSearch={values.hasSearch as boolean}
        hasClear={values.hasClear as true}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Estado onde mora'),
    txt('placeholder', 'Texto sem escolha', 'Escolha o estado'),
    sizes(),
    choice('variant', 'Estilo', 'input', [['input', 'Campo'], ['secondary', 'Botão'], ['ghost', 'Sem fundo']]),
    bool('sections', 'Com seções', false, { prop: 'options' }),
    bool('hasSearch', 'Busca'),
    bool('hasClear', 'Botão de limpar'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Selector escolhe <b>um valor</b> numa lista suspensa de tamanho moderado.</>}
      sections={[
        {
          title: 'Quantidade de opções',
          good: { caption: 'Uma lista que não caberia na tela.', node: <Selector label="Estado" options={flat} value="Bahia" onChange={() => {}} /> },
          bad: { caption: 'Com duas opções, mostre as duas: RadioList ou SegmentedControl.', node: <Selector label="Unidade" options={['cm', 'pol']} value="cm" onChange={() => {}} /> },
        },
      ]}
      tips={['Passando de 20 opções sem seções, considere o Typeahead.', 'Não use para ações (DropdownMenu) nem para navegar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Selector'],
      extraImports: [useStateImport],
      setup: [v.hasClear ? 'const [value, setValue] = useState<string | null>(null)' : 'const [value, setValue] = useState<string>()', ''],
      body: jsx('Selector', [
        ...fieldLines(v),
        line(v.sections ? "options={[{ type: 'section', title: 'Norte', options: [{ value: 'Acre' }, { value: 'Pará' }] }]}" : "options={['Acre', 'Bahia', 'Ceará', 'Goiás']}", 'sections'),
        line('value={value}'),
        line('onChange={setValue}'),
        str('placeholder', v.placeholder),
        str('size', v.size, 'md'),
        str('variant', v.variant, 'input'),
        flag('hasSearch', v.hasSearch),
        flag('hasClear', v.hasClear),
      ]),
    }),
  props: propTable<SelectorProps>()([
    ...fieldDocs,
    { name: 'options', type: 'SelectorOptionType[]', default: '—', description: 'Textos, objetos (value, label, icon…), divisórias e seções.' },
    { name: 'value', type: 'string | null', default: '—', description: 'Escolha atual.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'placeholder', type: 'string', default: "'Select…'", description: 'Texto sem escolha.' },
    { name: 'variant', type: "'input' | 'secondary' | 'ghost'", default: "'input'", description: 'Aparência do gatilho.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
    { name: 'hasSearch', type: 'boolean', default: 'false', description: 'Campo para filtrar.' },
    { name: 'hasClear', type: 'boolean', default: 'false', description: 'Botão para limpar.' },
    { name: 'renderOption', type: '(option) => ReactNode', default: '—', description: 'Desenho próprio das linhas.' },
  ]),
}

export default doc
