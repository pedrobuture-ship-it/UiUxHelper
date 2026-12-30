import { Button, type ButtonProps } from '@fluentui/react-components'
import { CalendarMonthRegular } from '@fluentui/react-icons'
import { example, flag, iconImport, jsx, propTable, raw, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const appearances = [
  { value: 'secondary', hint: 'O botão comum, e o padrão. Use nas ações que não são a principal, como "Cancelar".' },
  { value: 'primary', hint: 'A ação principal da tela. Use só um por tela, senão nenhum se destaca.' },
  { value: 'outline', hint: 'Só o contorno, sem preenchimento. Bom sobre fundos coloridos ou imagens.' },
  { value: 'subtle', hint: 'Parece texto até o mouse passar por cima. Bom quando há muitas ações menores juntas.' },
  { value: 'transparent', hint: 'Sem fundo nem borda, mesmo com o mouse em cima. Para ações bem discretas.' },
]

function toProps(v: Values) {
  return {
    appearance: v.appearance as ButtonProps['appearance'],
    size: v.size as ButtonProps['size'],
    shape: v.shape as ButtonProps['shape'],
    disabled: v.disabled as boolean,
    icon: v.icon ? <CalendarMonthRegular /> : undefined,
  }
}

const pair = (first: [string, ButtonProps['appearance']?], second: [string, ButtonProps['appearance']?]) => (
  <div className="row">
    <Button appearance={first[1]}>{first[0]}</Button>
    <Button appearance={second[1]}>{second[0]}</Button>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'appearance', label: 'Aparência', default: 'primary', options: appearances },
    { type: 'text', key: 'label', prop: 'children', label: 'Texto', default: 'Agendar reunião' },
    {
      type: 'choice',
      key: 'size',
      label: 'Tamanho',
      default: 'medium',
      options: [
        { value: 'small', label: 'P', hint: 'Para áreas apertadas, como tabelas e barras de ferramentas.' },
        { value: 'medium', label: 'M', hint: 'O padrão. Serve para a maioria dos casos.' },
        { value: 'large', label: 'G', hint: 'Para dar destaque, como na entrada de uma página.' },
      ],
    },
    {
      type: 'choice',
      key: 'shape',
      label: 'Formato',
      default: 'rounded',
      options: [
        { value: 'rounded', label: 'Arredondado', hint: 'O padrão do Fluent.' },
        { value: 'circular', label: 'Pílula', hint: 'Cantos totalmente redondos.' },
        { value: 'square', label: 'Reto', hint: 'Cantos retos, para encostar em bordas e painéis.' },
      ],
    },
    { type: 'boolean', key: 'icon', label: 'Ícone', default: false, hint: 'Só quando ajuda a reconhecer a ação.' },
    { type: 'boolean', key: 'disabled', label: 'Desativado', default: false, hint: 'Mostre num tooltip o que está indisponível e por quê.' },
  ],

  Preview: ({ values }) => <Button {...toProps(values)}>{String(values.label)}</Button>,

  // A amostra ignora "disabled" e "icon" para continuar comparando só a aparência.
  Sample: ({ values, option }) => (
    <Button {...toProps({ ...values, appearance: option, size: 'small', disabled: false, icon: false })}>Botão</Button>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Use um botão para <b>executar uma ação</b>: salvar, enviar, excluir. Para levar a pessoa a outra
          página, use um <b>Link</b>.
        </>
      }
      sections={[
        {
          title: 'Hierarquia',
          good: {
            caption: 'Um só primary, à esquerda das outras ações.',
            node: (
              <>
                <span>Salvar as alterações?</span>
                {pair(['Salvar', 'primary'], ['Cancelar'])}
              </>
            ),
          },
          bad: {
            caption: 'Dois primary disputam atenção.',
            node: (
              <>
                <span>Salvar as alterações?</span>
                {pair(['Salvar', 'primary'], ['Cancelar', 'primary'])}
              </>
            ),
          },
        },
        {
          title: 'Texto do botão',
          good: {
            caption: 'O verbo diz o que vai acontecer.',
            node: (
              <>
                <span>O arquivo será apagado.</span>
                {pair(['Excluir arquivo', 'primary'], ['Cancelar'])}
              </>
            ),
          },
          bad: {
            caption: '"OK" obriga a reler a pergunta.',
            node: (
              <>
                <span>O arquivo será apagado.</span>
                {pair(['OK', 'primary'], ['Não'])}
              </>
            ),
          },
        },
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Button'],
      extraImports: [iconImport('icon', v.icon, 'CalendarMonthRegular')],
      body: jsx(
        'Button',
        [
          str('appearance', v.appearance, 'secondary'),
          str('size', v.size, 'medium'),
          str('shape', v.shape, 'rounded'),
          raw('icon', v.icon, 'icon={<CalendarMonthRegular />}'),
          flag('disabled', v.disabled),
        ],
        [text('label', v.label)],
      ),
    }),

  props: propTable<ButtonProps>()([
    { name: 'appearance', type: appearances.map((a) => `'${a.value}'`).join(' | '), default: "'secondary'", description: 'Estilo visual e ênfase do botão.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho do botão.' },
    { name: 'shape', type: "'rounded' | 'circular' | 'square'", default: "'rounded'", description: 'Formato dos cantos.' },
    { name: 'icon', type: 'Slot', default: '—', description: 'Ícone exibido antes ou depois do texto.' },
    { name: 'iconPosition', type: "'before' | 'after'", default: "'before'", description: 'Posição do ícone.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'disabledFocusable', type: 'boolean', default: 'false', description: 'Desativado, mas ainda focável pelo teclado.' },
  ]),
}

export default doc
