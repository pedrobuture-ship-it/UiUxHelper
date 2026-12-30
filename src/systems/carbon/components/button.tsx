import { Button, type ButtonProps } from '@carbon/react'
import { Add } from '@carbon/icons-react'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const kinds = {
  primary: 'A ação principal. Uma só por tela ou janela.',
  secondary: 'A alternativa à principal, como "Cancelar", quase sempre ao lado dela.',
  tertiary: 'Só contorno. Ações independentes, sem par.',
  ghost: 'Sem fundo. A de menor ênfase, para ações em barras e cartões.',
  danger: 'Ação que apaga ou não tem volta.',
  'danger--tertiary': 'Perigo com contorno, quando o vermelho cheio pesaria demais.',
  'danger--ghost': 'Perigo discreto, por exemplo "Remover" numa linha de lista.',
}

const toProps = (v: Values) => ({
  kind: v.kind as ButtonProps<'button'>['kind'],
  size: v.size as ButtonProps<'button'>['size'],
  disabled: v.disabled as boolean,
  renderIcon: v.icon ? Add : undefined,
})

const pair = (first: [string, ButtonProps<'button'>['kind']], second: [string, ButtonProps<'button'>['kind']]) => (
  <div className="row">
    <Button size="md" kind={second[1]}>{second[0]}</Button>
    <Button size="md" kind={first[1]}>{first[0]}</Button>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    variant('kind', 'Tipo', 'primary', kinds),
    txt('label', 'Texto', 'Criar projeto', { prop: 'children' }),
    choice('size', 'Tamanho', 'lg', [
      ['sm', 'sm', '32px, para tabelas e barras.'],
      ['md', 'md', '40px, comum em formulários.'],
      ['lg', 'lg', '48px, o padrão.'],
      ['xl', 'xl', '64px, para ocupar o rodapé de uma área.'],
    ]),
    bool('icon', 'Ícone', false, { prop: 'renderIcon', hint: 'No Carbon o ícone fica à direita do texto.' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Button {...toProps(values)}>{String(values.label)}</Button>,
  Sample: ({ values, option }) => (
    <Button {...toProps({ ...values, kind: option, size: 'sm', icon: false, disabled: false })}>Botão</Button>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Botão é para <b>agir</b>: criar, salvar, excluir. Para ir a outra página, use <b>Link</b>.
        </>
      }
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'Um primary, à direita, e o secondary ao lado.', node: pair(['Salvar', 'primary'], ['Cancelar', 'secondary']) },
          bad: { caption: 'Dois primary disputam atenção.', node: pair(['Salvar', 'primary'], ['Cancelar', 'primary']) },
        },
        {
          title: 'Texto',
          good: { caption: 'Verbo e objeto, sem adivinhação.', node: pair(['Excluir arquivo', 'danger'], ['Cancelar', 'secondary']) },
          bad: { caption: '"OK" obriga a reler a pergunta.', node: pair(['OK', 'danger'], ['Não', 'secondary']) },
        },
      ]}
      tips={['No Carbon o texto do botão fica alinhado à esquerda e o ícone à direita.', 'Para várias ações juntas, use ButtonSet, ComboButton ou MenuButton.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button'],
      extraImports: [icons('icon', v.icon, 'Add')],
      body: jsx(
        'Button',
        [str('kind', v.kind, 'primary'), str('size', v.size, 'lg'), raw('icon', v.icon, 'renderIcon={Add}'), flag('disabled', v.disabled)],
        [text('label', v.label)],
      ),
    }),
  props: propTable<ButtonProps<'button'>>()([
    { name: 'kind', type: Object.keys(kinds).map((k) => `'${k}'`).join(' | '), default: "'primary'", description: 'Ênfase e intenção do botão.' },
    { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'", default: "'lg'", description: 'Altura do botão.' },
    { name: 'renderIcon', type: 'ComponentType', default: '—', description: 'Ícone à direita do texto.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'href', type: 'string', default: '—', description: 'Faz o botão virar um link.' },
    { name: 'hasIconOnly', type: 'boolean', default: 'false', description: 'Só ícone; exige iconDescription.' },
    { name: 'iconDescription', type: 'string', default: '—', description: 'Texto do ícone para leitores de tela e tooltip.' },
  ]),
}

export default doc
