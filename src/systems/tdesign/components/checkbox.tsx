import { Checkbox, type CheckboxProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, indent, jsx, line, propTable, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const OPTIONS = ['E-mail', 'SMS', 'Aviso no app']

function Demo({ values: v }: { values: Values }) {
  const [picked, setPicked] = useState<(string | number | boolean)[]>(['E-mail'])
  const [one, setOne] = useState(true)
  if (v.kind === 'one') {
    return (
      <Checkbox checked={one} onChange={setOne} indeterminate={v.indeterminate as boolean} disabled={v.disabled as boolean} readonly={v.readonly as boolean}>
        {String(v.label)}
      </Checkbox>
    )
  }
  const all = picked.length === OPTIONS.length
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      {v.kind === 'all' && (
        <Checkbox checked={all} indeterminate={!all && picked.length > 0} disabled={v.disabled as boolean} readonly={v.readonly as boolean} onChange={(on) => setPicked(on ? OPTIONS : [])}>
          Todos os canais
        </Checkbox>
      )}
      <Checkbox.Group value={picked} onChange={setPicked} options={OPTIONS} max={v.max ? 2 : undefined} disabled={v.disabled as boolean} readonly={v.readonly as boolean} />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Uso', 'one', [['one', 'Uma só', 'Liga ou desliga uma opção.'], ['group', 'Grupo', 'Várias de uma lista.'], ['all', 'Com "todos"', 'Uma caixa marca as outras e fica parcial.']], { prop: false }),
    txt('label', 'Texto (uma só)', 'Aceito receber novidades', { prop: 'children' }),
    bool('indeterminate', 'Parcial (uma só)', false, { prop: 'indeterminate' }),
    bool('max', 'Máximo de 2 (grupo)', false, { prop: 'max' }),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.kind)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Checkbox serve para <b>escolher várias opções</b> de um conjunto, ou marcar uma opção que só vale depois de enviada.</>}
      sections={[
        {
          title: 'Vale depois de enviar',
          good: { caption: 'Um aceite dentro de um formulário: conta quando a pessoa envia.', node: <Checkbox defaultChecked>Li e aceito os termos</Checkbox> },
          bad: { caption: 'Para algo que liga na hora, o Switch diz melhor.', node: <Checkbox defaultChecked>Wi-Fi ligado</Checkbox> },
        },
        {
          title: 'Alinhamento',
          good: { caption: 'Com textos de tamanhos diferentes, uma por linha.', node: <Checkbox.Group defaultValue={['a']} options={[{ value: 'a', label: 'Resumo semanal' }, { value: 'b', label: 'Alertas de cobrança e de segurança' }]} style={{ display: 'grid', gap: 8 }} /> },
          bad: { caption: 'Em sequência numa linha estreita, fica difícil parear caixa e texto.', node: <div style={{ maxWidth: 310 }}><Checkbox.Group options={['Resumo semanal', 'Cobrança', 'Segurança da conta', 'Novidades']} /></div> },
        },
      ]}
      tips={['Se a caixa obrigatória for esquecida, avise junto dela.', 'Quando marcar traz um risco, a diretriz sugere confirmar num diálogo.']}
    />
  ),
  code: (v) => {
    const common = [flag('readonly', v.readonly), flag('disabled', v.disabled)]
    if (v.kind === 'one') {
      return example({
        imports: ['Checkbox'],
        setup: lines('const [checked, setChecked] = useState(true)'),
        extraImports: [line("import { useState } from 'react'")],
        body: jsx('Checkbox', [line('checked={checked}', 'kind'), line('onChange={setChecked}'), flag('indeterminate', v.indeterminate), ...common], [text('label', v.label)]),
      })
    }
    const all = v.kind === 'all'
    const group = jsx('Checkbox.Group', [line('value={picked}', 'kind'), line('onChange={setPicked}'), line('options={options}'), !!v.max && line('max={2}', 'max'), ...common])
    return example({
      imports: ['Checkbox'],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines(
        "const options = ['E-mail', 'SMS', 'Aviso no app']",
        "const [picked, setPicked] = useState<(string | number | boolean)[]>(['E-mail'])",
        all && ['const all = picked.length === options.length', 'kind'],
      ),
      body: all
        ? [
            line('<>'),
            ...indent(jsx('Checkbox', [line('checked={all}', 'kind'), line('indeterminate={!all && picked.length > 0}', 'kind'), line('onChange={(on) => setPicked(on ? options : [])}')], [line('Todos os canais')])),
            ...indent(group),
            line('</>'),
          ]
        : group,
    })
  },
  props: propTable<CheckboxProps & { options?: unknown; max?: number }>()([
    { name: 'checked', type: 'boolean', default: 'false', description: 'Marcada (ou defaultChecked).' },
    { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Estado parcial.' },
    { name: 'label', type: 'TNode', default: '—', description: 'Texto; também pode ir como filho.' },
    { name: 'value', type: 'string | number | boolean', default: '—', description: 'Valor dentro de um grupo.' },
    { name: 'checkAll', type: 'boolean', default: 'false', description: 'No grupo, faz a opção marcar todas.' },
    { name: 'options', type: 'CheckboxOption[]', default: '—', description: 'Checkbox.Group: as opções.' },
    { name: 'max', type: 'number', default: '—', description: 'Checkbox.Group: limite de escolhas.' },
    { name: 'readonly', type: 'boolean', default: '—', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(checked, context) => void', default: '—', description: 'Mudou.' },
  ]),
}

export default doc
