import { Badge, HintDot, NotificationCircle, type BadgeProps } from 'baseui/badge'
import { Button, KIND } from 'baseui/button'
import { flag, jsx, line, propTable } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Formato', 'Badge', [['Badge', 'Texto'], ['NotificationCircle', 'Número', 'Contagem de pendências.'], ['HintDot', 'Ponto', 'Só avisa que há novidade.']], { prop: false }),
    txt('content', 'Conteúdo', '3', { prop: 'content' }),
    select('color', 'Cor', 'accent', ['accent', 'primary', 'positive', 'negative', 'warning']),
    select('placement', 'Posição', 'topRightEdge', ['topLeftEdge', 'topRightEdge', 'bottomLeftEdge', 'bottomRightEdge', 'topLeft', 'topRight', 'bottomLeft', 'bottomRight'], { hint: 'Edge fica na borda, sem cobrir o texto. O ponto ignora.' }),
    bool('hidden', 'Escondido'),
  ],
  Preview: ({ values }) => {
    const color = values.color as BadgeProps['color']
    const anchor = <Button kind={KIND.secondary}>Mensagens</Button>
    const shared = { color, hidden: values.hidden as boolean }
    if (values.type === 'HintDot') return <HintDot {...shared}>{anchor}</HintDot>
    const Component = values.type === 'Badge' ? Badge : NotificationCircle
    return (
      <Component {...shared} content={String(values.content)} placement={values.placement as BadgeProps['placement']}>
        {anchor}
      </Component>
    )
  },
  Usage: () => (
    <Usage
      intro="Badge marca um item com um estado ou uma contagem, sem tirar espaço do conteúdo."
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Número curto, com teto.', node: <div className="row"><NotificationCircle content="9+"><Button kind={KIND.secondary}>Avisos</Button></NotificationCircle></div> },
          bad: { caption: 'Número enorme estoura o círculo.', node: <div className="row"><NotificationCircle content="1287"><Button kind={KIND.secondary}>Avisos</Button></NotificationCircle></div> },
        },
      ]}
      tips={['Leve a contagem também para o nome acessível do botão.']}
    />
  ),
  code: (v) => {
    const tag = String(v.type)
    const dot = tag === 'HintDot'
    return example({
      from: 'badge',
      imports: [tag],
      extraImports: [from('button', 'Button')],
      body: jsx(
        tag,
        [!dot && { key: 'content', text: `content=${JSON.stringify(v.content)}` }, v.color !== 'accent' && { key: 'color', text: `color="${v.color}"` }, !dot && v.placement !== 'topRight' && { key: 'placement', text: `placement="${v.placement}"` }, flag('hidden', v.hidden)],
        [line('<Button kind="secondary">Mensagens</Button>', 'type')],
      ),
    })
  },
  props: propTable<BadgeProps>()([
    { name: 'content', type: 'nó', default: 'obrigatório', description: 'Texto ou número. HintDot não tem.' },
    { name: 'color', type: 'COLOR', default: '—', description: 'Significado.' },
    { name: 'placement', type: 'PLACEMENT', default: "'topRight'", description: 'Onde fica em relação ao filho.' },
    { name: 'hidden', type: 'boolean', default: 'false', description: 'Some sem mexer no layout.' },
    { name: 'children', type: 'nó', default: '—', description: 'O item marcado.' },
  ]),
}
export default doc
