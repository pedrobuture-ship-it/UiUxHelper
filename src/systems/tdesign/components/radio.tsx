import { Radio, type RadioGroupProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, sizeControl, sizeDoc } from '../kit'

const OPTIONS = [
  { value: 'mes', label: 'Mensal' },
  { value: 'ano', label: 'Anual' },
  { value: 'bi', label: 'Bienal' },
]

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<string>('mes')
  return (
    <Radio.Group
      value={value}
      onChange={(next) => setValue(next === undefined ? '' : String(next))}
      options={OPTIONS}
      theme={v.theme as RadioGroupProps['theme']}
      variant={v.variant as RadioGroupProps['variant']}
      direction={v.direction as RadioGroupProps['direction']}
      size={v.size as RadioGroupProps['size']}
      allowUncheck={v.allowUncheck as boolean}
      readonly={v.readonly as boolean}
      disabled={v.disabled as boolean}
      style={v.direction === 'vertical' && v.theme === 'radio' ? { display: 'grid', gap: 8 } : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('theme', 'Aparência', 'radio', [['radio', 'Bolinhas'], ['button', 'Botões', 'Para alternar uma visão ou um filtro.']]),
    choice('variant', 'Variante (botões)', 'outline', [['outline', 'Contorno'], ['primary-filled', 'Cheio, marca'], ['default-filled', 'Cheio, neutro']]),
    choice('direction', 'Direção', 'horizontal', [['horizontal', 'Linha'], ['vertical', 'Coluna']]),
    sizeControl(),
    bool('allowUncheck', 'Permite desmarcar', false, { prop: 'allowUncheck' }),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Radio serve para escolher <b>uma opção entre poucas que se excluem</b>, todas à vista.</>}
      sections={[
        {
          title: 'Poucas opções',
          good: { caption: 'Três opções visíveis: dá para comparar de uma olhada.', node: <Radio.Group defaultValue="mes" options={OPTIONS} /> },
          bad: { caption: 'Lista longa toma a tela; um Select resolve.', node: <Radio.Group options={['Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Goiás', 'Maranhão'].map((l) => ({ value: l, label: l }))} /> },
        },
        {
          title: 'Ligar um recurso',
          good: { caption: 'Para ligar ou desligar, uma caixa ou um Switch.', node: <label className="row">Cópia automática <Radio.Group theme="button" variant="default-filled" defaultValue="s" options={[{ value: 's', label: 'Ligada' }, { value: 'n', label: 'Desligada' }]} /></label> },
          bad: { caption: 'Um radio sozinho não dá para desmarcar.', node: <Radio>Ativar cópia automática</Radio> },
        },
      ]}
      tips={['Se uma opção precisa de detalhes, abra-os ali perto, não num diálogo.', 'Texto que explica a opção pode ir num Tooltip.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Radio'],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines("const [value, setValue] = useState('mes')"),
      body: jsx('Radio.Group', [
        line('value={value}'),
        line('onChange={(next) => setValue(String(next ?? \'\'))}'),
        str('theme', v.theme, 'radio'),
        v.theme === 'button' && str('variant', v.variant, 'outline'),
        str('direction', v.direction, 'horizontal'),
        str('size', v.size, 'medium'),
        flag('allowUncheck', v.allowUncheck),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
        line('options={['),
        line("  { value: 'mes', label: 'Mensal' },"),
        line("  { value: 'ano', label: 'Anual' },"),
        line("  { value: 'bi', label: 'Bienal' },"),
        line(']}'),
      ]),
    }),
  props: propTable<RadioGroupProps>()([
    { name: 'options', type: 'RadioOption[]', default: '—', description: 'Opções do grupo.' },
    { name: 'value', type: 'string | number | boolean', default: '—', description: 'Escolhida (ou defaultValue).' },
    { name: 'theme', type: "'radio' | 'button'", default: "'radio'", description: 'Bolinhas ou botões.' },
    { name: 'variant', type: "'outline' | 'primary-filled' | 'default-filled'", default: "'outline'", description: 'Desenho dos botões.' },
    { name: 'direction', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Disposição.' },
    sizeDoc,
    { name: 'allowUncheck', type: 'boolean', default: 'false', description: 'Permite tirar a escolha.' },
    { name: 'readonly', type: 'boolean', default: '—', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Trocou a opção.' },
  ]),
}

export default doc
