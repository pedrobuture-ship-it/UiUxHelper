import { Divider, type DividerProps } from '@fluentui/react-components'
import { example, flag, jsx, propTable, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const appearances = [
  { value: 'default', hint: 'O padrão.' },
  { value: 'subtle', hint: 'Linha mais fraca, para separações leves.' },
  { value: 'strong', hint: 'Linha mais forte, para separações importantes.' },
  { value: 'brand', hint: 'Na cor da marca.' },
]

const toProps = (v: Values) => ({
  appearance: v.appearance as DividerProps['appearance'],
  alignContent: v.alignContent as DividerProps['alignContent'],
  inset: v.inset as boolean,
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'appearance', label: 'Aparência', default: 'default', options: appearances },
    { type: 'text', key: 'label', prop: 'children', label: 'Texto', default: 'Hoje', hint: 'Apresenta a seção que vem abaixo. Pode ficar vazio.' },
    {
      type: 'choice',
      key: 'alignContent',
      label: 'Posição do texto',
      default: 'center',
      options: [
        { value: 'start', label: 'Início' },
        { value: 'center', label: 'Centro' },
        { value: 'end', label: 'Fim' },
      ],
    },
    { type: 'boolean', key: 'inset', label: 'Recuado', default: false, hint: 'A linha não encosta nas bordas: sugere itens mais relacionados.' },
  ],

  Preview: ({ values }) => (
    <div className="wide boxed">
      <Divider {...toProps(values)}>{String(values.label) || undefined}</Divider>
    </div>
  ),
  Sample: ({ option }) => (
    <Divider appearance={option as DividerProps['appearance']} style={{ width: 70, minHeight: 0, flexGrow: 0 }} />
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Use para <b>separar grupos de conteúdo</b> e criar ritmo, junto de espaçamento e títulos.
        </>
      }
      sections={[
        {
          title: 'Com títulos',
          good: {
            caption: 'A linha vem antes do título da próxima seção.',
            node: (
              <>
                <span>Seu nome e foto.</span>
                <Divider />
                <b>Notificações</b>
              </>
            ),
          },
          bad: {
            caption: 'A linha sublinha o título e o separa do próprio conteúdo.',
            node: (
              <>
                <b>Notificações</b>
                <Divider />
                <span>E-mail e avisos no celular.</span>
              </>
            ),
          },
        },
      ]}
      tips={[
        'O Divider não traz margem: deixe ao menos 12px acima e abaixo.',
        'Se a linha for só decorativa, esconda com aria-hidden.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Divider'],
      body: jsx(
        'Divider',
        [
          str('appearance', v.appearance, 'default'),
          str('alignContent', v.alignContent, 'center'),
          flag('inset', v.inset),
        ],
        String(v.label) ? [text('label', v.label)] : undefined,
      ),
    }),

  props: propTable<DividerProps>()([
    { name: 'appearance', type: "'default' | 'subtle' | 'strong' | 'brand'", default: "'default'", description: 'Cor e força da linha.' },
    { name: 'alignContent', type: "'start' | 'center' | 'end'", default: "'center'", description: 'Onde o texto fica.' },
    { name: 'inset', type: 'boolean', default: 'false', description: 'Recua a linha das bordas.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Linha vertical.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto ou ícone no meio da linha.' },
  ]),
}

export default doc
