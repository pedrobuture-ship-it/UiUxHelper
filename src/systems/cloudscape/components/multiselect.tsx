import { useState } from 'react'
import Multiselect, { type MultiselectProps } from '@cloudscape-design/components/multiselect'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Field } from '../demo'
import { example, fieldControls, inField, on, useStateImport, opt } from '../kit'

const options = ['Criação', 'Leitura', 'Alteração', 'Exclusão', 'Auditoria'].map((label) => ({ value: label.toLowerCase(), label }))

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState<readonly MultiselectProps.Option[]>(options.slice(0, 3))
  return (
    <Field values={values}>
      <Multiselect
        selectedOptions={selected}
        onChange={({ detail }) => setSelected(detail.selectedOptions)}
        options={options}
        placeholder={opt(values.placeholder)}
        filteringType={values.filtering ? 'auto' : 'none'}
        enableSelectAll={values.selectAll as boolean}
        hideTokens={values.hideTokens as boolean}
        inlineTokens={values.inlineTokens as boolean}
        tokenLimit={values.tokenLimit as number}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
        deselectAriaLabel={(o) => `Remover ${o.label}`}
        expandToViewport
      />
    </Field>
  )
}

const demo = { fieldLabel: 'Permissões', tokenLimit: 5 }

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Permissões'),
    txt('placeholder', 'Texto sem escolha', 'Escolha as permissões'),
    bool('filtering', 'Busca na lista', false, { prop: 'filteringType' }),
    bool('selectAll', 'Selecionar todas', false, { prop: 'enableSelectAll' }),
    bool('inlineTokens', 'Escolhas dentro do campo', false, { prop: 'inlineTokens' }),
    bool('hideTokens', 'Esconder os tokens'),
    range('tokenLimit', 'Tokens à vista', 5, [1, 5, 1], { prop: 'tokenLimit' }),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Escolha de <b>vários itens</b> numa lista. Os escolhidos aparecem como tokens, que dá para remover um a um.
        </>
      }
      sections={[
        {
          title: 'Muitas escolhas',
          good: { caption: 'Um limite mantém o formulário curto.', node: <Demo values={{ ...demo, tokenLimit: 2 }} /> },
          bad: { caption: 'Sem limite, os tokens empurram o resto da tela.', node: <Demo values={demo} /> },
        },
      ]}
      tips={['Com até sete opções e espaço, um grupo de Checkbox mostra tudo.', 'Ordene por nome, a menos que exista uma prioridade.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormField', 'Multiselect'],
      extraImports: [useStateImport, "import type { MultiselectProps } from '@cloudscape-design/components/multiselect'"],
      setup: [line('const [selected, setSelected] = useState<readonly MultiselectProps.Option[]>([])'), line('')],
      body: inField(
        v,
        jsx('Multiselect', [
          { text: 'selectedOptions={selected}' },
          { text: 'onChange={({ detail }) => setSelected(detail.selectedOptions)}' },
          { text: "options={[{ value: 'leitura', label: 'Leitura' }, { value: 'alteracao', label: 'Alteração' }]}" },
          str('placeholder', v.placeholder, ''),
          on('filtering', v.filtering, 'filteringType="auto"'),
          on('selectAll', v.selectAll, 'enableSelectAll'),
          flag('inlineTokens', v.inlineTokens),
          flag('hideTokens', v.hideTokens),
          num('tokenLimit', v.tokenLimit, 5),
          flag('disabled', v.disabled),
          flag('readOnly', v.readOnly),
          { text: 'deselectAriaLabel={(option) => `Remover ${option.label}`}' },
        ]),
      ),
    }),
  props: propTable<MultiselectProps>()([
    { name: 'selectedOptions', type: 'ReadonlyArray<Option>', default: '[]', description: 'Itens escolhidos.' },
    { name: 'onChange', type: '({ detail: { selectedOptions } }) => void', default: '—', description: 'Mudança na escolha.' },
    { name: 'options', type: 'ReadonlyArray<Option | OptionGroup>', default: '[]', description: 'Opções.' },
    { name: 'filteringType', type: "'none' | 'auto' | 'manual'", default: "'none'", description: 'Busca na lista.' },
    { name: 'enableSelectAll', type: 'boolean', default: '—', description: 'Item para marcar todas.' },
    { name: 'inlineTokens', type: 'boolean', default: '—', description: 'Escolhas mostradas no próprio campo.' },
    { name: 'hideTokens', type: 'boolean', default: 'false', description: 'Sem tokens abaixo.' },
    { name: 'tokenLimit', type: 'number', default: '—', description: 'Quantos tokens antes de “mostrar mais”.' },
    { name: 'keepOpen', type: 'boolean', default: 'true', description: 'A lista fica aberta após escolher.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: 'false', description: 'Somente leitura.' },
  ]),
}

export default doc
