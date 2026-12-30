import { Button, MessageBar, MessageBarActions, MessageBarBody, MessageBarTitle, type MessageBarProps } from '@fluentui/react-components'
import { DismissRegular } from '@fluentui/react-icons'
import { useState } from 'react'
import { bool, choice, txt, variant } from '../../controls'
import { example, jsx, line, propTable, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

function Bar({ values }: { values: Values }) {
  const [hidden, setHidden] = useState(false)
  if (hidden) return <Button onClick={() => setHidden(false)}>Mostrar de novo</Button>
  return (
    <div style={{ width: 'min(520px, 100%)' }}>
      <MessageBar intent={values.intent as MessageBarProps['intent']} layout={values.layout as MessageBarProps['layout']} shape={values.shape as MessageBarProps['shape']}>
        <MessageBarBody>
          <MessageBarTitle>{String(values.title)}</MessageBarTitle>
          {String(values.body)}
        </MessageBarBody>
        <MessageBarActions containerAction={values.dismissible ? <Button appearance="transparent" icon={<DismissRegular />} aria-label="Fechar" onClick={() => setHidden(true)} /> : undefined}>
          {values.action && <Button size="small">Renovar</Button>}
        </MessageBarActions>
      </MessageBar>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    variant('intent', 'Intenção', 'warning', {
      info: 'O padrão: informação neutra.',
      success: 'Algo foi concluído.',
      warning: 'Atenção: pode virar problema. Ofereça uma ação.',
      error: 'Algo falhou. Ofereça como resolver.',
    }),
    txt('title', 'Título', 'Assinatura quase no fim', { prop: false }),
    txt('body', 'Texto', 'Ela vence em 3 dias.', { prop: false, hint: 'Curto e específico.' }),
    choice('layout', 'Disposição', 'auto', [['auto', 'Auto'], ['singleline', 'Uma linha'], ['multiline', 'Várias']]),
    choice('shape', 'Cantos', 'rounded', [['rounded', 'Arredondados'], ['square', 'Retos', 'Para ocupar a borda de um painel.']]),
    bool('action', 'Ação', true, { prop: false, hint: 'Erros e avisos precisam de um botão ou link.' }),
    bool('dismissible', 'Pode fechar', true, { prop: 'containerAction' }),
  ],

  Preview: ({ values }) => <Bar values={values} />,
  Sample: ({ option }) => (
    <MessageBar intent={option as MessageBarProps['intent']}>
      <MessageBarBody>Aa</MessageBarBody>
    </MessageBar>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Comunica o <b>estado de uma tela ou seção</b>, no próprio lugar. Para evitar uma ação destrutiva, use{' '}
          <b>Dialog</b>; para o retorno de uma ação, <b>Toast</b>.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Diz o que houve, sem redundância.', node: <MessageBar intent="success"><MessageBarBody>Orçamento enviado.</MessageBarBody></MessageBar> },
          bad: { caption: 'O ícone já mostra que deu certo.', node: <MessageBar intent="success"><MessageBarBody>Sucesso! Operação realizada com sucesso.</MessageBarBody></MessageBar> },
        },
      ]}
      tips={['No topo da área a que se refere.', 'Várias mensagens ficam num MessageBarGroup.']}
    />
  ),

  code: (v) => {
    const [title, body] = [text('title', v.title), text('body', v.body)]
    return example({
      imports: ['Button', 'MessageBar', 'MessageBarActions', 'MessageBarBody', 'MessageBarTitle'],
      extraImports: [v.dismissible ? { key: 'dismissible', text: "import { DismissRegular } from '@fluentui/react-icons'" } : false],
      body: jsx(
        'MessageBar',
        [str('intent', v.intent, 'info'), str('layout', v.layout, 'auto'), str('shape', v.shape, 'rounded')],
        [
          line('<MessageBarBody>'),
          line('  <MessageBarTitle>'),
          { ...title, text: `    ${title.text}` },
          line('  </MessageBarTitle>'),
          { ...body, text: `  ${body.text}` },
          line('</MessageBarBody>'),
          ...jsx(
            'MessageBarActions',
            [v.dismissible ? { key: 'dismissible', text: 'containerAction={<Button appearance="transparent" icon={<DismissRegular />} aria-label="Fechar" />}' } : false],
            v.action ? [line('<Button size="small">Renovar</Button>', 'action')] : [],
          ),
        ],
      ),
    })
  },

  props: propTable<MessageBarProps>()([
    { name: 'intent', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: 'Tipo da mensagem.' },
    { name: 'layout', type: "'auto' | 'singleline' | 'multiline'", default: "'auto'", description: 'Disposição do conteúdo.' },
    { name: 'shape', type: "'rounded' | 'square'", default: "'rounded'", description: 'Cantos.' },
    { name: 'politeness', type: "'assertive' | 'polite'", default: 'conforme a intenção', description: 'Urgência do anúncio para leitores de tela.' },
  ]),
}

export default doc
