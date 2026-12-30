import { Text, type TextProps } from '@astryxdesign/core/Text'
import { flag, jsx, num, propTable, str, text } from '../../code'
import { bool, choice, range, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const types = ['body', 'large', 'label', 'supporting', 'code', 'display-1', 'display-2', 'display-3'] as const

const doc: ComponentDoc = {
  controls: [
    txt('children', 'Texto', 'Seu pedido 1041 foi confirmado e sai amanhã cedo do nosso depósito.'),
    select('type', 'Tipo', 'body', types.map((t) => [t, t] as [string, string])),
    choice('color', 'Cor', '', [['', 'Do tipo'], ['primary', 'Principal'], ['secondary', 'Apoio'], ['accent', 'Destaque'], ['disabled', 'Apagada']]),
    choice('weight', 'Peso', '', [['', 'Do tipo'], ['normal', 'Normal'], ['medium', 'Médio'], ['semibold', 'Semi'], ['bold', 'Negrito']]),
    range('maxLines', 'Máximo de linhas', 0, [0, 4, 1], { hint: '0 = sem corte.' }),
    bool('hasTabularNumbers', 'Números alinhados'),
    bool('hasStrikethrough', 'Riscado'),
  ],
  Preview: ({ values }) => (
    <div className="ax-narrow">
      <Text
        display="block"
        type={values.type as TextProps['type']}
        color={(values.color || undefined) as TextProps['color']}
        weight={(values.weight || undefined) as TextProps['weight']}
        maxLines={Number(values.maxLines)}
        hasTabularNumbers={values.hasTabularNumbers as boolean}
        hasStrikethrough={values.hasStrikethrough as boolean}
      >
        {String(values.children)}
      </Text>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Text aplica a tipografia do tema pelo <b>papel</b> do texto, em vez de tamanho e peso soltos.</>}
      sections={[
        {
          title: 'Tipo antes de ajuste',
          good: { caption: 'supporting já traz tamanho e cor.', node: <Text type="supporting">Atualizado hoje</Text> },
          bad: { caption: 'Ajustes à mão deixam de acompanhar o tema.', node: <Text size="2xs" color="secondary" weight="medium">Atualizado hoje</Text> },
        },
      ]}
      tips={['Para títulos, use Heading.', 'Com maxLines, o texto cortado aparece inteiro numa dica.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Text'],
      body: jsx(
        'Text',
        [str('type', v.type, 'body'), str('color', v.color, ''), str('weight', v.weight, ''), num('maxLines', v.maxLines, 0), flag('hasTabularNumbers', v.hasTabularNumbers), flag('hasStrikethrough', v.hasStrikethrough)],
        [text('children', v.children)],
      ),
    }),
  props: propTable<TextProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O texto.' },
    { name: 'type', type: types.map((t) => `'${t}'`).join(' | '), default: "'body'", description: 'Papel semântico.' },
    { name: 'size', type: "'4xs' … '4xl'", default: 'do tipo', description: 'Tamanho à mão.' },
    { name: 'color', type: "'primary' | 'secondary' | 'disabled' | 'accent' | …", default: 'do tipo', description: 'Cor.' },
    { name: 'weight', type: "'normal' | 'medium' | 'semibold' | 'bold'", default: 'do tipo', description: 'Peso.' },
    { name: 'display', type: "'inline' | 'block'", default: "'inline'", description: 'Fluxo.' },
    { name: 'as', type: "'span' | 'p' | 'div' | 'label' | …", default: "'span'", description: 'Elemento HTML.' },
    { name: 'maxLines', type: 'number', default: '0', description: 'Corta com reticências.' },
    { name: 'hasTabularNumbers', type: 'boolean', default: 'false', description: 'Dígitos de mesma largura.' },
    { name: 'hasStrikethrough', type: 'boolean', default: 'false', description: 'Riscado.' },
  ]),
}

export default doc
