import { Text, ToggleButton, type ToggleButtonProps } from '@react-spectrum/s2'
import Star from '@react-spectrum/s2/icons/Star'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { element, example } from '../kit'

const toProps = (v: Values): Omit<ToggleButtonProps, 'children'> => ({
  size: v.size as ToggleButtonProps['size'],
  isQuiet: v.isQuiet as boolean,
  isEmphasized: v.isEmphasized as boolean,
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Fixar', { prop: 'children' }),
    bool('isSelected', 'Selecionado', true, { prop: 'defaultSelected' }),
    bool('isEmphasized', 'Com ênfase', false, { hint: 'Fundo azul quando selecionado, para chamar atenção numa barra.' }),
    bool('isQuiet', 'Discreto'),
    choice('size', 'Tamanho', 'M', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    bool('isDisabled', 'Desativado'),
  ],
  // A chave recria o botão quando o estado inicial muda no painel.
  Preview: ({ values }) => (
    <ToggleButton key={String(values.isSelected)} {...toProps(values)} defaultSelected={values.isSelected as boolean}>
      <Star />
      <Text>{String(values.label)}</Text>
    </ToggleButton>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          ToggleButton liga e desliga um <b>modo</b>: fixar um painel, aplicar negrito. O estado fica visível no próprio botão.
        </>
      }
      sections={[
        {
          title: 'Texto estável',
          good: { caption: 'O nome não muda; o fundo diz se está ligado.', node: <ToggleButton defaultSelected>Fixar</ToggleButton> },
          bad: { caption: '"Desafixar" selecionado confunde: está fixado ou não?', node: <ToggleButton defaultSelected>Desafixar</ToggleButton> },
        },
      ]}
      tips={['Para ligar uma preferência num formulário, use Switch ou Checkbox.', 'Só com ícone, dê um aria-label e uma dica.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Text', 'ToggleButton'],
      icons: ['Star'],
      body: jsx(
        'ToggleButton',
        [
          !!v.isSelected && { key: 'isSelected', text: 'defaultSelected' },
          str('size', v.size, 'M'),
          flag('isEmphasized', v.isEmphasized),
          flag('isQuiet', v.isQuiet),
          flag('isDisabled', v.isDisabled),
        ],
        [line('<Star />'), element('Text', 'label', v.label)],
      ),
    }),
  props: propTable<ToggleButtonProps>()([
    { name: 'isSelected', type: 'boolean', default: '—', description: 'Estado, quando controlado por fora.' },
    { name: 'defaultSelected', type: 'boolean', default: 'false', description: 'Estado inicial.' },
    { name: 'onChange', type: '(isSelected: boolean) => void', default: '—', description: 'Chamado quando o estado muda.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Destaque azul quando selecionado.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem fundo em repouso.' },
    { name: 'size', type: "'XS' | 'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
  ]),
}

export default doc
