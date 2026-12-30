import { Checkbox, type CheckboxProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const channels = ['E-mail', 'SMS', 'Aplicativo']

function Demo({ values: v }: { values: Values }) {
  const [checked, setChecked] = useState(false)
  const [list, setList] = useState(['E-mail'])
  const disabled = v.disabled as boolean
  if (v.mode === 'single') {
    return (
      <Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} disabled={disabled}>
        {String(v.label)}
      </Checkbox>
    )
  }
  return (
    <div className="stack">
      {v.mode === 'all' && (
        <Checkbox
          indeterminate={list.length > 0 && list.length < channels.length}
          checked={list.length === channels.length}
          onChange={(e) => setList(e.target.checked ? channels : [])}
          disabled={disabled}
        >
          Todos os canais
        </Checkbox>
      )}
      <Checkbox.Group options={channels} value={list} onChange={setList} disabled={disabled} style={v.vertical ? { flexDirection: 'column' } : undefined} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Formato', 'single', [
      ['single', 'Uma caixa', 'Aceite ou preferência de sim e não.'],
      ['group', 'Grupo', 'Várias opções independentes.'],
      ['all', 'Com "todos"', 'A caixa do topo marca o grupo e mostra o estado parcial.'],
    ], { prop: 'componente' }),
    txt('label', 'Rótulo', 'Quero receber o resumo semanal', { prop: 'children', hint: 'No formato de uma caixa.' }),
    bool('vertical', 'Grupo em coluna', false, { prop: 'style', hint: 'O grupo é uma caixa flex: basta mudar a direção.' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Marca uma ou várias opções. Ao contrário do Switch, marcar <b>não age na hora</b>: vale quando o formulário é enviado.
        </>
      }
      sections={[
        {
          title: 'Texto da opção',
          good: { caption: 'Afirmação positiva.', node: <Checkbox defaultChecked>Receber avisos por e-mail</Checkbox> },
          bad: { caption: 'Negação confunde: marcar para não receber.', node: <Checkbox>Não desativar os avisos</Checkbox> },
        },
      ]}
      tips={['No Form.Item, use valuePropName="checked".', 'Se as opções se excluem, o componente certo é o Radio.']}
    />
  ),
  code: (v) => {
    const disabled = flag('disabled', v.disabled)
    if (v.mode === 'single') {
      return example({
        imports: ['Checkbox'],
        body: jsx('Checkbox', [line('onChange={(e) => console.log(e.target.checked)}'), disabled], [line(String(v.label).replace(/[<>{}&]/g, ''), 'label')]),
      })
    }
    const all = v.mode === 'all'
    const group = jsx('Checkbox.Group', [
      line('options={canais}'),
      all && { key: 'mode', text: 'value={marcados}' },
      all && { key: 'mode', text: 'onChange={setMarcados}' },
      !!v.vertical && { key: 'vertical', text: "style={{ flexDirection: 'column' }}" },
      disabled,
    ])
    return example({
      imports: ['Checkbox'],
      extraImports: [all && line("import { useState } from 'react'")],
      setup: [line("const canais = ['E-mail', 'SMS', 'Aplicativo']"), ...(all ? [line("const [marcados, setMarcados] = useState(['E-mail'])", 'mode')] : []), line('')],
      body: all
        ? [
            line('<>'),
            ...lines(
              '  <Checkbox',
              '    indeterminate={marcados.length > 0 && marcados.length < canais.length}',
              '    checked={marcados.length === canais.length}',
              '    onChange={(e) => setMarcados(e.target.checked ? canais : [])}',
              '  >',
              '    Todos os canais',
              '  </Checkbox>',
            ),
            ...group.map((l) => ({ ...l, text: `  ${l.text}` })),
            line('</>'),
          ]
        : group,
    })
  },
  props: propTable<CheckboxProps>()([
    { name: 'checked', type: 'boolean', default: 'false', description: 'Marcada (controlado).' },
    { name: 'defaultChecked', type: 'boolean', default: 'false', description: 'Estado inicial.' },
    { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Traço de "parte marcada".' },
    { name: 'onChange', type: '(e) => void', default: '—', description: 'Marcou ou desmarcou.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    disabledDoc,
  ]),
}

export default doc
