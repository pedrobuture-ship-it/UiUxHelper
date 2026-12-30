import { useState } from 'react'
import { Switch, type SwitchProps } from '@astryxdesign/core/Switch'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState(true)
  return (
    <div className="ax-wide">
      <Switch
        {...fieldProps(values)}
        value={value}
        onChange={setValue}
        size={values.size as 'sm' | 'md'}
        labelPosition={values.labelPosition as SwitchProps['labelPosition']}
        labelSpacing={values.labelSpacing as SwitchProps['labelSpacing']}
        isLoading={values.isLoading as boolean}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Modo silencioso', 'Sem sons nem avisos na tela.'),
    choice('size', 'Tamanho', 'md', [['sm', 'P'], ['md', 'M']]),
    choice('labelPosition', 'Rótulo', 'end', [['start', 'Antes'], ['end', 'Depois']]),
    choice('labelSpacing', 'Distância', 'hug', [['hug', 'Junto'], ['spread', 'Nas pontas']]),
    bool('isLoading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Switch liga e desliga algo que <b>vale na hora</b>, sem botão de salvar.</>}
      sections={[
        {
          title: 'Efeito imediato',
          good: { caption: 'Preferência aplicada ao tocar.', node: <Switch label="Tema de alto contraste" value onChange={() => {}} /> },
          bad: { caption: 'Aceite de termos vai junto do envio: use CheckboxInput.', node: <Switch label="Aceito os termos" value={false} onChange={() => {}} /> },
        },
      ]}
      tips={['O rótulo descreve o que fica ligado, e não muda com o estado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Switch'],
      extraImports: [useStateImport],
      setup: ['const [value, setValue] = useState(true)', ''],
      body: jsx('Switch', [
        ...fieldLines(v),
        line('value={value}'),
        line('onChange={setValue}'),
        str('size', v.size, 'md'),
        str('labelPosition', v.labelPosition, 'end'),
        str('labelSpacing', v.labelSpacing, 'hug'),
        flag('isLoading', v.isLoading),
      ]),
    }),
  props: propTable<SwitchProps>()([
    ...fieldDocs,
    { name: 'value', type: 'boolean', default: '—', description: 'Ligado ou desligado.' },
    { name: 'onChange', type: '(checked, event) => void', default: '—', description: 'Chamado ao alternar.' },
    { name: 'changeAction', type: '(checked) => void | Promise<void>', default: '—', description: 'Salva com atualização otimista.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tamanho.' },
    { name: 'labelPosition', type: "'start' | 'end'", default: "'end'", description: 'Lado do rótulo.' },
    { name: 'labelSpacing', type: "'hug' | 'spread'", default: "'hug'", description: 'Junto ou nas pontas.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Indicador de andamento.' },
  ]),
}

export default doc
