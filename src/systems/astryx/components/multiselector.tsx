import { useState } from 'react'
import { MultiSelector, type MultiSelectorProps } from '@astryxdesign/core/MultiSelector'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, sizes, useStateImport, type Size } from '../kit'

const options = ['Design', 'Engenharia', 'Jurídico', 'Marketing', 'Produto', 'Suporte']

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState<string[]>(['Design', 'Produto'])
  return (
    <div className="ax-narrow">
      <MultiSelector
        {...fieldProps(values)}
        options={options}
        value={value}
        onChange={setValue}
        placeholder="Escolha as áreas"
        size={values.size as Size}
        triggerDisplay={values.triggerDisplay as MultiSelectorProps['triggerDisplay']}
        hasSearch={values.hasSearch as boolean}
        hasSelectAll={values.hasSelectAll as boolean}
        selectAllLabel="Marcar todas"
        hasClear={values.hasClear as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Áreas convidadas'),
    choice('triggerDisplay', 'No campo fechado', 'count', [['count', 'Quantidade'], ['labels', 'Nomes'], ['badges', 'Selos']]),
    sizes(),
    bool('hasSearch', 'Busca'),
    bool('hasSelectAll', 'Marcar todas'),
    bool('hasClear', 'Botão de limpar'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>MultiSelector marca <b>várias opções</b> numa lista suspensa, quando não cabem todas à vista.</>}
      sections={[
        {
          title: 'O que mostrar',
          good: { caption: 'Os nomes escolhidos à vista.', node: <MultiSelector label="Áreas" options={options} value={['Design', 'Produto']} onChange={() => {}} triggerDisplay="labels" /> },
          bad: { caption: 'Três opções ficam melhores numa CheckboxList.', node: <MultiSelector label="Avisos" options={['E-mail', 'SMS', 'Push']} value={['SMS']} onChange={() => {}} /> },
        },
      ]}
      tips={['Passe selectAllLabel em português.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['MultiSelector'],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState<string[]>(['Design'])", ''],
      body: jsx('MultiSelector', [
        ...fieldLines(v),
        line("options={['Design', 'Engenharia', 'Produto']}"),
        line('value={value}'),
        line('onChange={setValue}'),
        line('placeholder="Escolha as áreas"'),
        str('triggerDisplay', v.triggerDisplay, 'count'),
        str('size', v.size, 'md'),
        flag('hasSearch', v.hasSearch),
        flag('hasSelectAll', v.hasSelectAll),
        !!v.hasSelectAll && line('selectAllLabel="Marcar todas"', 'hasSelectAll'),
        flag('hasClear', v.hasClear),
      ]),
    }),
  props: propTable<MultiSelectorProps>()([
    ...fieldDocs,
    { name: 'options', type: 'MultiSelectorOptionType[]', default: '—', description: 'Opções, divisórias e seções.' },
    { name: 'value', type: 'string[]', default: '—', description: 'Marcadas.' },
    { name: 'onChange', type: '(value: string[]) => void', default: '—', description: 'Chamado ao mudar.' },
    { name: 'triggerDisplay', type: "'count' | 'labels' | 'badges'", default: "'count'", description: 'O que o campo fechado mostra.' },
    { name: 'maxBadges', type: 'number', default: '3', description: 'Selos antes do "+N".' },
    { name: 'hasSearch', type: 'boolean', default: 'false', description: 'Campo para filtrar.' },
    { name: 'hasSelectAll', type: 'boolean', default: 'false', description: 'Caixa de marcar todas.' },
    { name: 'hasClear', type: 'boolean', default: 'false', description: 'Botão para limpar.' },
    { name: 'hasCreate', type: 'boolean', default: 'false', description: 'Permite criar uma opção pela busca.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura.' },
  ]),
}

export default doc
