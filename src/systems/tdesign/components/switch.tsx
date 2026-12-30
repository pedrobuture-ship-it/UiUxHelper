import { Switch, type SwitchProps } from 'tdesign-react'
import { CheckIcon, CloseIcon } from 'tdesign-icons-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, icons, lines, sizeControl, sizeDoc } from '../kit'

const LABELS: Record<string, SwitchProps['label']> = {
  none: undefined,
  text: ['Sim', 'Não'],
  icon: [<CheckIcon key="s" />, <CloseIcon key="n" />],
}

function Demo({ values: v }: { values: Values }) {
  const [on, setOn] = useState(true)
  return (
    <label className="row">
      Sincronizar fotos
      <Switch value={on} onChange={(next) => setOn(next as boolean)} label={LABELS[String(v.label)]} size={v.size as SwitchProps['size']} loading={v.loading as boolean} disabled={v.disabled as boolean} />
    </label>
  )
}

const doc: ComponentDoc = {
  controls: [
    sizeControl(),
    choice('label', 'Marca dentro', 'none', [['none', 'Nada'], ['text', 'Texto'], ['icon', 'Ícones']]),
    bool('loading', 'Carregando', false, { hint: 'Enquanto a mudança é salva.' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Switch <b>liga ou desliga algo na hora</b>, sem botão de enviar.</>}
      sections={[
        {
          title: 'Texto ao lado',
          good: { caption: 'O texto nomeia o que é controlado.', node: <label className="row">Modo avião <Switch /></label> },
          bad: { caption: 'Frase com negação: ligado quer dizer o quê?', node: <label className="row">Não desativar avisos <Switch defaultValue /></label> },
        },
      ]}
      tips={['Se ligar ou desligar traz risco, confirme num diálogo antes.', 'Quando a escolha só vale depois de enviar um formulário, use Checkbox.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Switch'],
      extraImports: [line("import { useState } from 'react'"), v.label === 'icon' && icons('CheckIcon', 'CloseIcon')],
      setup: lines('const [on, setOn] = useState(true)'),
      body: jsx('Switch', [
        line('value={on}'),
        line('onChange={(next) => setOn(next as boolean)}'),
        line("aria-label=\"Sincronizar fotos\""),
        str('size', v.size, 'medium'),
        raw('label', v.label === 'text', "label={['Sim', 'Não']}"),
        raw('label', v.label === 'icon', 'label={[<CheckIcon key="s" />, <CloseIcon key="n" />]}'),
        flag('loading', v.loading),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<SwitchProps>()([
    { name: 'value', type: 'string | number | boolean', default: '—', description: 'Ligado ou não (ou defaultValue).' },
    { name: 'customValue', type: '[ligado, desligado]', default: '—', description: 'Valores no lugar de true e false.' },
    { name: 'label', type: 'TNode[] | TNode', default: '—', description: 'Conteúdo de ligado e desligado.' },
    sizeDoc,
    { name: 'loading', type: 'boolean', default: 'false', description: 'Mostra que está salvando.' },
    { name: 'beforeChange', type: '() => boolean | Promise<boolean>', default: '—', description: 'Pode barrar a mudança.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Mudou.' },
  ]),
}

export default doc
