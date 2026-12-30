import { useState } from 'react'
import { Checkbox, type CheckboxProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const initial = values.checked === 'mixed' ? null : values.checked === 'on'
  const [checked, setChecked] = useState<boolean | null>(initial)
  return (
    <Checkbox
      id="pf-checkbox-preview"
      label={String(values.label)}
      description={values.description ? 'Um e-mail por dia, só quando houver mudança.' : undefined}
      body={values.body && checked ? 'Enviado para o e-mail da conta.' : undefined}
      isChecked={checked}
      labelPosition={values.labelPosition as CheckboxProps['labelPosition']}
      isRequired={values.isRequired as boolean}
      isDisabled={values.isDisabled as boolean}
      isValid={!values.invalid}
      onChange={(_, v) => setChecked(v)}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Receber resumo diário'),
    choice('checked', 'Estado inicial', 'off', [['off', 'Desmarcada'], ['on', 'Marcada'], ['mixed', 'Parcial', 'Parte dos subitens está marcada.']], { prop: 'isChecked' }),
    choice('labelPosition', 'Posição do rótulo', 'end', [['end', 'Depois'], ['start', 'Antes']]),
    bool('description', 'Descrição', false),
    bool('body', 'Conteúdo ao marcar', false),
    bool('isRequired', 'Obrigatório'),
    bool('invalid', 'Inválido', false, { prop: 'isValid' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.checked)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Checkbox deixa marcar <b>nenhuma, uma ou várias</b> opções de uma lista curta, ou confirmar uma escolha.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Afirmativo: marcar significa sim.', node: <Checkbox id="pf-cb-good" label="Enviar notificações" /> },
          bad: { caption: 'Negação dupla confunde.', node: <Checkbox id="pf-cb-bad" label="Não desativar as notificações" /> },
        },
        {
          title: 'Escolha única',
          good: { caption: 'Várias ao mesmo tempo: caixas.', node: <div className="stack"><Checkbox id="pf-cb-a" label="E-mail" /><Checkbox id="pf-cb-b" label="Mensagem no celular" /></div> },
          bad: { caption: 'Opções que se excluem pedem Radio.', node: <div className="stack"><Checkbox id="pf-cb-c" label="Plano mensal" /><Checkbox id="pf-cb-d" label="Plano anual" /></div> },
        },
      ]}
      tips={['Para um ajuste que vale na hora, use Switch.', 'Mais de cinco opções: considere um Select com várias escolhas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Checkbox'],
      extraImports: [useStateImport],
      setup: [line(`const [isChecked, setChecked] = useState<boolean | null>(${v.checked === 'mixed' ? 'null' : v.checked === 'on'})`, 'checked'), line('')],
      body: jsx('Checkbox', [
        { text: 'id="resumo"' },
        str('label', v.label),
        !!v.description && { key: 'description', text: 'description="Um e-mail por dia."' },
        !!v.body && { key: 'body', text: "body={isChecked && 'Enviado para o e-mail da conta.'}" },
        { text: 'isChecked={isChecked}' },
        str('labelPosition', v.labelPosition, 'end'),
        flag('isRequired', v.isRequired),
        !!v.invalid && { key: 'invalid', text: 'isValid={false}' },
        flag('isDisabled', v.isDisabled),
        { text: 'onChange={(_, checked) => setChecked(checked)}' },
      ]),
    }),
  props: propTable<CheckboxProps>()([
    { name: 'id', type: 'string', default: '— (obrigatório)', description: 'Identificador do campo.' },
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'isChecked', type: 'boolean | null', default: '—', description: 'Marcada; null é o estado parcial.' },
    { name: 'onChange', type: '(event, checked) => void', default: '—', description: 'Ao marcar ou desmarcar.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Explicação abaixo do rótulo.' },
    { name: 'body', type: 'ReactNode', default: '—', description: 'Conteúdo extra abaixo.' },
    { name: 'labelPosition', type: "'start' | 'end'", default: "'end'", description: 'Lado do rótulo.' },
    { name: 'isRequired', type: 'boolean', default: '—', description: 'Obrigatória.' },
    { name: 'isValid', type: 'boolean', default: 'true', description: 'Cor de erro quando falso.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
