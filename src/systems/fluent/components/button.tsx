import { Button, type ButtonProps } from '@fluentui/react-components'
import { CalendarMonthRegular } from '@fluentui/react-icons'
import type { ReactNode } from 'react'
import type { CodeLine, ComponentDoc, Values } from '../../types'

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

function Example({ good, caption, children }: { good: boolean; caption: string; children: ReactNode }) {
  return (
    <figure className={`example ${good ? 'good' : 'bad'}`}>
      <strong>{good ? '✓ Certo' : '✗ Evite'}</strong>
      <div className="example-dialog">{children}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'appearance', label: 'Aparência', default: 'primary', options: appearances },
    { type: 'text', key: 'label', label: 'Texto', default: 'Agendar reunião' },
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

  Preview: ({ values }) => <Button {...toProps(values)}>{values.label}</Button>,

  // A amostra ignora "disabled" e "icon" para continuar comparando só a aparência.
  Sample: ({ values, option }) => (
    <Button {...toProps({ ...values, appearance: option, size: 'small', disabled: false, icon: false })}>
      Botão
    </Button>
  ),

  Usage: () => (
    <div className="usage">
      <p>
        Use um botão para <b>executar uma ação</b>: salvar, enviar, excluir. Para levar a pessoa a outra
        página, use um <b>Link</b>.
      </p>

      <h3>Hierarquia</h3>
      <div className="examples">
        <Example good caption="Um só primary, à esquerda das outras ações.">
          <span>Salvar as alterações?</span>
          <div>
            <Button appearance="primary">Salvar</Button>
            <Button>Cancelar</Button>
          </div>
        </Example>
        <Example good={false} caption="Dois primary disputam atenção.">
          <span>Salvar as alterações?</span>
          <div>
            <Button appearance="primary">Salvar</Button>
            <Button appearance="primary">Cancelar</Button>
          </div>
        </Example>
      </div>

      <h3>Texto do botão</h3>
      <div className="examples">
        <Example good caption="O verbo diz o que vai acontecer.">
          <span>O arquivo será apagado.</span>
          <div>
            <Button appearance="primary">Excluir arquivo</Button>
            <Button>Cancelar</Button>
          </div>
        </Example>
        <Example good={false} caption='"OK" obriga a reler a pergunta.'>
          <span>O arquivo será apagado.</span>
          <div>
            <Button appearance="primary">OK</Button>
            <Button>Não</Button>
          </div>
        </Example>
      </div>
    </div>
  ),

  code: (v) => {
    const attrs: CodeLine[] = []
    if (v.appearance !== 'secondary') attrs.push({ key: 'appearance', text: `      appearance="${v.appearance}"` })
    if (v.size !== 'medium') attrs.push({ key: 'size', text: `      size="${v.size}"` })
    if (v.shape !== 'rounded') attrs.push({ key: 'shape', text: `      shape="${v.shape}"` })
    if (v.icon) attrs.push({ key: 'icon', text: '      icon={<CalendarMonthRegular />}' })
    if (v.disabled) attrs.push({ key: 'disabled', text: '      disabled' })
    // Texto com caracteres especiais do JSX vai como expressão.
    const label = /[<>{}&]/.test(String(v.label)) ? `{${JSON.stringify(v.label)}}` : String(v.label)

    return [
      { text: "import { Button } from '@fluentui/react-components'" },
      ...(v.icon ? [{ key: 'icon', text: "import { CalendarMonthRegular } from '@fluentui/react-icons'" }] : []),
      { text: '' },
      { text: 'export function Example() {' },
      { text: '  return (' },
      ...(attrs.length ? [{ text: '    <Button' }, ...attrs, { text: '    >' }] : [{ text: '    <Button>' }]),
      { key: 'label', text: `      ${label}` },
      { text: '    </Button>' },
      { text: '  )' },
      { text: '}' },
    ]
  },

  props: [
    { name: 'appearance', type: appearances.map((a) => `'${a.value}'`).join(' | '), default: "'secondary'", description: 'Estilo visual e ênfase do botão.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho do botão.' },
    { name: 'shape', type: "'rounded' | 'circular' | 'square'", default: "'rounded'", description: 'Formato dos cantos.' },
    { name: 'icon', type: 'Slot', default: '—', description: 'Ícone exibido antes ou depois do texto.' },
    { name: 'iconPosition', type: "'before' | 'after'", default: "'before'", description: 'Posição do ícone.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'disabledFocusable', type: 'boolean', default: 'false', description: 'Desativado, mas ainda focável pelo teclado.' },
  ],
}

export default doc
