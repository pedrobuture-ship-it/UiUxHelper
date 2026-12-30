import { Persona, type PersonaProps } from '@fluentui/react-components'
import { example, flag, jsx, propTable, raw, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const positions = [
  { value: 'after', hint: 'Texto depois do avatar, o padrão. Bom em listas.' },
  { value: 'before', hint: 'Texto antes do avatar.' },
  { value: 'below', hint: 'Texto embaixo, para cartões de perfil.' },
]

const toProps = (v: Values): PersonaProps => ({
  name: String(v.name),
  secondaryText: String(v.secondaryText) || undefined,
  textPosition: v.textPosition as PersonaProps['textPosition'],
  size: v.size as PersonaProps['size'],
  presenceOnly: v.presenceOnly as boolean,
  presence: v.presence === 'none' ? undefined : { status: v.presence as 'available' },
  avatar: { color: 'colorful' },
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'textPosition', label: 'Posição do texto', default: 'after', options: positions },
    { type: 'text', key: 'name', label: 'Nome', default: 'Lara Nunes' },
    { type: 'text', key: 'secondaryText', label: 'Segunda linha', default: 'Designer de produto', hint: 'Uma palavra ou frase curta, sem ponto.' },
    {
      type: 'choice',
      key: 'size',
      label: 'Tamanho',
      default: 'huge',
      options: [
        { value: 'small', label: 'P' },
        { value: 'medium', label: 'M' },
        { value: 'large', label: 'G' },
        { value: 'huge', label: 'GG' },
      ],
    },
    {
      type: 'choice',
      key: 'presence',
      label: 'Presença',
      default: 'available',
      options: [
        { value: 'none', label: 'Sem' },
        { value: 'available', label: 'Livre' },
        { value: 'busy', label: 'Ocupado' },
        { value: 'away', label: 'Ausente' },
      ],
    },
    { type: 'boolean', key: 'presenceOnly', label: 'Só a presença', default: false, hint: 'Troca o avatar pelo selo, em telas apertadas. Precisa ter presença.' },
  ],

  Preview: ({ values }) => <Persona {...toProps(values)} />,
  Sample: ({ option }) => <Persona name="Ana" textPosition={option as PersonaProps['textPosition']} size="small" />,

  Usage: () => (
    <Usage
      intro={
        <>
          Uma pessoa <b>com contexto</b>: avatar, presença e até quatro linhas de texto. Se basta a imagem,
          use o <b>Avatar</b>.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Linhas curtas, lidas de relance.', node: <Persona name="Caio Lima" secondaryText="Financeiro" avatar={{ color: 'colorful' }} /> },
          bad: {
            caption: 'Texto longo pede um popover, não uma Persona.',
            node: <Persona name="Caio Lima" secondaryText="Trabalha no financeiro desde 2019 e cuida das contas a pagar." avatar={{ color: 'colorful' }} />,
          },
        },
      ]}
      tips={['A Persona é estática. Se for clicável, cuide do foco e do teclado.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Persona'],
      body: jsx('Persona', [
        str('name', v.name),
        str('secondaryText', v.secondaryText, ''),
        str('textPosition', v.textPosition, 'after'),
        str('size', v.size, 'medium'),
        raw('presence', v.presence !== 'none', `presence={{ status: '${v.presence}' }}`),
        flag('presenceOnly', v.presenceOnly),
        { text: "avatar={{ color: 'colorful' }}" },
      ]),
    }),

  props: propTable<PersonaProps>()([
    { name: 'name', type: 'string', default: '—', description: 'Nome, também usado no avatar.' },
    { name: 'secondaryText', type: 'Slot', default: '—', description: 'Segunda linha. Há também tertiaryText e quaternaryText.' },
    { name: 'textPosition', type: "'after' | 'before' | 'below'", default: "'after'", description: 'Posição do texto.' },
    { name: 'textAlignment', type: "'start' | 'center'", default: "'start'", description: 'Alinhamento do texto.' },
    { name: 'size', type: "'extra-small' a 'huge'", default: "'medium'", description: 'Tamanho.' },
    { name: 'presence', type: 'Slot', default: '—', description: 'Status da pessoa.' },
    { name: 'presenceOnly', type: 'boolean', default: 'false', description: 'Mostra o selo no lugar do avatar.' },
    { name: 'avatar', type: 'Slot', default: '—', description: 'Ajustes do avatar.' },
  ]),
}

export default doc
