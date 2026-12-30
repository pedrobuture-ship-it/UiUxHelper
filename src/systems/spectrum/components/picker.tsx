import { Header, Heading, Picker, PickerItem, type PickerProps, PickerSection, Text } from '@react-spectrum/s2'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

type Props = PickerProps<object, 'single' | 'multiple'>

const cities = [
  ['belem', 'Belém'],
  ['curitiba', 'Curitiba'],
  ['recife', 'Recife'],
  ['goiania', 'Goiânia'],
]

const items = cities.map(([id, label]) => (
  <PickerItem key={id} id={id}>
    {label}
  </PickerItem>
))

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Cidade', ''),
    choice('selectionMode', 'Seleção', 'single', [['single', 'Uma'], ['multiple', 'Várias']]),
    bool('isQuiet', 'Discreto'),
    choice('direction', 'Abre para', 'bottom', [['bottom', 'Baixo'], ['top', 'Cima']]),
    bool('sections', 'Seções', false, { prop: false }),
    bool('descriptions', 'Descrições', false, { prop: false }),
  ],
  Preview: ({ values }) => {
    const list = values.descriptions
      ? cities.map(([id, label]) => (
          <PickerItem key={id} id={id} textValue={label}>
            <Text slot="label">{label}</Text>
            <Text slot="description">Atendimento presencial</Text>
          </PickerItem>
        ))
      : items
    return (
      <Picker
        key={String(values.selectionMode) + labelKey(values)}
        {...(fieldProps(values) as object)}
        selectionMode={values.selectionMode as Props['selectionMode']}
        isQuiet={values.isQuiet as boolean}
        direction={values.direction as Props['direction']}
      >
        {values.sections ? (
          <>
            <PickerSection>
              <Header>
                <Heading>Norte e Nordeste</Heading>
              </Header>
              {[list[0], list[2]]}
            </PickerSection>
            <PickerSection>
              <Header>
                <Heading>Sul e Centro-Oeste</Heading>
              </Header>
              {[list[1], list[3]]}
            </PickerSection>
          </>
        ) : (
          list
        )}
      </Picker>
    )
  },
  Usage: () => (
    <Usage
      intro={
        <>
          Picker escolhe numa <b>lista suspensa</b>, quando há pouco espaço. Se a lista é longa e vale digitar para filtrar, use <b>ComboBox</b>.
        </>
      }
      sections={[
        {
          title: 'Itens',
          good: { caption: 'Curtos, em uma linha.', node: <Picker label="Entrega" defaultValue="a"><PickerItem id="a">Retirada</PickerItem><PickerItem id="b">Correios</PickerItem></Picker> },
          bad: {
            caption: 'Frases inteiras quebram em várias linhas.',
            node: (
              <Picker label="Entrega" defaultValue="a">
                <PickerItem id="a">Quero passar na loja para buscar o meu pedido quando puder</PickerItem>
              </Picker>
            ),
          },
        },
      ]}
      tips={['Com até umas cinco opções, um RadioGroup mostra tudo de uma vez.', 'Deixe o botão largo o bastante para mostrar a opção escolhida.', 'Rótulo, itens e exemplo com só a primeira letra maiúscula.']}
    />
  ),
  code: (v) => {
    const item = ([id, label]: string[]) =>
      v.descriptions
        ? jsx('PickerItem', [line(`id="${id}"`), line(`textValue="${label}"`)], [line(`<Text slot="label">${label}</Text>`), line('<Text slot="description">Atendimento presencial</Text>', 'descriptions')])
        : [line(`<PickerItem id="${id}">${label}</PickerItem>`)]
    const section = (title: string, list: string[][]) => jsx('PickerSection', [], [line('<Header>', 'sections'), line(`  <Heading>${title}</Heading>`, 'sections'), line('</Header>', 'sections'), ...list.flatMap(item)])
    return example({
      imports: [...(v.sections ? ['Header', 'Heading'] : []), 'Picker', 'PickerItem', ...(v.sections ? ['PickerSection'] : []), ...(v.descriptions ? ['Text'] : [])],
      body: jsx(
        'Picker',
        [...fieldLines(v), str('selectionMode', v.selectionMode, 'single'), flag('isQuiet', v.isQuiet), str('direction', v.direction, 'bottom')],
        v.sections ? [...section('Norte e Nordeste', [cities[0], cities[2]]), ...section('Sul e Centro-Oeste', [cities[1], cities[3]])] : cities.flatMap(item),
      ),
    })
  },
  props: propTable<Props>()([
    ...fieldDocs,
    { name: 'selectionMode', type: "'single' | 'multiple'", default: "'single'", description: 'Quantas opções podem ser escolhidas.' },
    { name: 'value', type: 'Key | Key[]', default: '—', description: 'Escolha, quando controlado.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Chamado quando a escolha muda.' },
    { name: 'items', type: 'Iterable<T>', default: '—', description: 'Opções a partir de dados.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto sem escolha.' },
    { name: 'isQuiet', type: 'boolean', default: 'false', description: 'Sem fundo no botão.' },
    { name: 'direction', type: "'bottom' | 'top'", default: "'bottom'", description: 'Lado em que a lista abre.' },
    { name: 'menuWidth', type: 'number', default: '—', description: 'Largura da lista.' },
    { name: 'loadingState', type: 'LoadingState', default: '—', description: 'Carregamento assíncrono.' },
    { name: 'renderValue', type: '(items: T[]) => ReactNode', default: '—', description: 'Como mostrar o escolhido.' },
  ]),
}

export default doc
