import { ComboBox, ComboBoxItem, type ComboBoxProps } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

type Props = ComboBoxProps<object>

const states = ['Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Goiás', 'Maranhão', 'Pará', 'Paraná', 'Pernambuco', 'Piauí', 'Sergipe', 'Tocantins']

const items = states.map((name) => (
  <ComboBoxItem key={name} id={name}>
    {name}
  </ComboBoxItem>
))

const toProps = (v: Values) => ({
  ...(fieldProps(v) as object),
  allowsCustomValue: v.allowsCustomValue as boolean,
  menuTrigger: v.menuTrigger as Props['menuTrigger'],
  direction: v.direction as Props['direction'],
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Estado', ''),
    choice('menuTrigger', 'A lista abre', 'input', [
      ['input', 'Ao digitar', 'O padrão.'],
      ['focus', 'Ao focar', 'Quando o conteúdo é desconhecido ou complexo.'],
      ['manual', 'Só no botão', 'Quando as pessoas já conhecem as opções.'],
    ]),
    choice('direction', 'Abre para', 'bottom', [['bottom', 'Baixo'], ['top', 'Cima']]),
    bool('allowsCustomValue', 'Aceita texto fora da lista'),
  ],
  Preview: ({ values }) => <ComboBox key={labelKey(values)} {...toProps(values)}>{items}</ComboBox>,
  Usage: () => (
    <Usage
      intro={
        <>
          ComboBox é uma lista suspensa em que se <b>digita para filtrar</b>. Vale para listas longas; com menos de seis opções, prefira <b>RadioGroup</b>.
        </>
      }
      sections={[
        {
          title: 'Quando filtrar ajuda',
          good: { caption: 'Muitas opções conhecidas: digitar encurta o caminho.', node: <ComboBox label="Estado">{items}</ComboBox> },
          bad: {
            caption: 'Duas opções não precisam de busca.',
            node: (
              <ComboBox label="Aceita?">
                <ComboBoxItem>Sim</ComboBoxItem>
                <ComboBoxItem>Não</ComboBoxItem>
              </ComboBox>
            ),
          },
        },
      ]}
      tips={['Escolha uma largura que caiba a maioria das opções.', 'Mantenha os itens curtos.', 'Não conte com o exemplo dentro do campo para instruir.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ComboBox', 'ComboBoxItem'],
      body: jsx(
        'ComboBox',
        [...fieldLines(v), str('menuTrigger', v.menuTrigger, 'input'), str('direction', v.direction, 'bottom'), flag('allowsCustomValue', v.allowsCustomValue)],
        [...states.slice(0, 5).map((name) => line(`<ComboBoxItem id="${name}">${name}</ComboBoxItem>`)), line('{/* … */}')],
      ),
    }),
  props: propTable<Props>()([
    ...fieldDocs,
    { name: 'selectedKey', type: 'Key | null', default: '—', description: 'Escolha, quando controlado.' },
    { name: 'onSelectionChange', type: '(key: Key | null) => void', default: '—', description: 'Chamado quando a escolha muda.' },
    { name: 'inputValue', type: 'string', default: '—', description: 'Texto digitado, quando controlado.' },
    { name: 'onInputChange', type: '(value: string) => void', default: '—', description: 'Chamado a cada letra.' },
    { name: 'items', type: 'Iterable<T>', default: '—', description: 'Opções a partir de dados.' },
    { name: 'allowsCustomValue', type: 'boolean', default: 'false', description: 'Aceita texto que não está na lista.' },
    { name: 'menuTrigger', type: "'input' | 'focus' | 'manual'", default: "'input'", description: 'Quando a lista abre.' },
    { name: 'direction', type: "'bottom' | 'top'", default: "'bottom'", description: 'Lado em que a lista abre.' },
    { name: 'loadingState', type: 'LoadingState', default: '—', description: 'Carregamento assíncrono.' },
  ]),
}

export default doc
