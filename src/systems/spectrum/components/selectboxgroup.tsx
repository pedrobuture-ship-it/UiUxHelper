import { SelectBox, SelectBoxGroup, type SelectBoxGroupProps, Text } from '@react-spectrum/s2'
import Cloud from '@react-spectrum/s2/illustrations/linear/Cloud'
import Desktop from '@react-spectrum/s2/illustrations/linear/Desktop'
import Phone from '@react-spectrum/s2/illustrations/linear/Phone'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = SelectBoxGroupProps<object>

const options = [
  ['nuvem', 'Nuvem', 'Acesso de qualquer lugar', 'Cloud', Cloud],
  ['computador', 'Computador', 'Funciona sem internet', 'Desktop', Desktop],
  ['celular', 'Celular', 'Sempre à mão', 'Phone', Phone],
] as const

const boxes = (v: Partial<Values>) =>
  options.map(([id, label, description, , Art]) => (
    <SelectBox key={id} id={id} textValue={label}>
      {v.illustration ? <Art /> : null}
      <Text slot="label">{label}</Text>
      {v.descriptions ? <Text slot="description">{description}</Text> : null}
    </SelectBox>
  ))

const doc: ComponentDoc = {
  controls: [
    choice('selectionMode', 'Seleção', 'single', [['single', 'Uma'], ['multiple', 'Várias']]),
    choice('orientation', 'Conteúdo', 'vertical', [['vertical', 'Empilhado'], ['horizontal', 'Lado a lado']]),
    bool('illustration', 'Ilustração', true, { prop: false, hint: 'Se uma caixa tem, todas têm.' }),
    bool('descriptions', 'Descrição', false, { prop: false, hint: 'Só aparece com o conteúdo lado a lado.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(100%, 600px)' }}>
      <SelectBoxGroup
        key={String(values.selectionMode) + values.orientation + values.illustration}
        aria-label="Onde guardar"
        selectionMode={values.selectionMode as Props['selectionMode']}
        orientation={values.orientation as Props['orientation']}
        isDisabled={values.isDisabled as boolean}
        defaultSelectedKeys={['nuvem']}
        UNSAFE_style={{ width: '100%' }}
      >
        {boxes(values)}
      </SelectBoxGroup>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          SelectBoxGroup mostra <b>opções em caixas</b>, com ilustração e texto, para uma escolha que merece destaque.
        </>
      }
      sections={[
        {
          title: 'Escolher não é agir',
          good: {
            caption: 'Marca a caixa; um botão fora dela leva adiante.',
            node: (
              <SelectBoxGroup aria-label="Plano" orientation="horizontal" defaultSelectedKeys={['a']}>
                <SelectBox id="a" textValue="Pessoal">
                  <Text slot="label">Pessoal</Text>
                </SelectBox>
                <SelectBox id="b" textValue="Equipe">
                  <Text slot="label">Equipe</Text>
                </SelectBox>
              </SelectBoxGroup>
            ),
          },
          bad: {
            caption: 'Caixas como botões: "Sair" não é uma opção a marcar.',
            node: (
              <SelectBoxGroup aria-label="Ações" orientation="horizontal">
                <SelectBox id="a" textValue="Excluir conta">
                  <Text slot="label">Excluir conta</Text>
                </SelectBox>
                <SelectBox id="b" textValue="Sair">
                  <Text slot="label">Sair</Text>
                </SelectBox>
              </SelectBoxGroup>
            ),
          },
        },
      ]}
      tips={['De três a nove caixas; mais que isso, use Picker, RadioGroup ou CheckboxGroup.', 'Todas do mesmo tamanho, com folga para textos traduzidos.', 'Ilustração só quando esclarece.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SelectBox', 'SelectBoxGroup', 'Text'],
      illustrations: v.illustration ? options.map((o) => o[3]) : [],
      body: jsx(
        'SelectBoxGroup',
        [
          line('aria-label="Onde guardar"'),
          line("defaultSelectedKeys={['nuvem']}"),
          str('selectionMode', v.selectionMode, 'single'),
          str('orientation', v.orientation, 'vertical'),
          flag('isDisabled', v.isDisabled),
        ],
        options.flatMap(([id, label, description, art]) =>
          jsx('SelectBox', [line(`id="${id}"`), line(`textValue="${label}"`)], [
            ...(v.illustration ? [line(`<${art} />`, 'illustration')] : []),
            line(`<Text slot="label">${label}</Text>`),
            ...(v.descriptions ? [line(`<Text slot="description">${description}</Text>`, 'descriptions')] : []),
          ]),
        ),
      ),
    }),
  props: propTable<Props>()([
    { name: 'selectionMode', type: "'single' | 'multiple'", default: "'single'", description: 'Quantas caixas podem ser marcadas.' },
    { name: 'selectedKeys', type: 'Iterable<Key>', default: '—', description: 'Marcadas, quando controlado.' },
    { name: 'defaultSelectedKeys', type: 'Iterable<Key>', default: '—', description: 'Marcadas no começo.' },
    { name: 'onSelectionChange', type: '(keys) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Arranjo dentro de cada caixa.' },
    { name: 'disabledKeys', type: 'Iterable<Key>', default: '—', description: 'Caixas desativadas.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o grupo.' },
  ]),
}

export default doc
