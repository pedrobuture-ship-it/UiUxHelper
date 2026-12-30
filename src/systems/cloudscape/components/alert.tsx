import Alert, { type AlertProps } from '@cloudscape-design/components/alert'
import Button from '@cloudscape-design/components/button'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, opt, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [visible, setVisible] = useState(true)
  if (!visible) return <Button onClick={() => setVisible(true)}>Mostrar de novo</Button>
  return (
    <div className="cs-wide">
      <Alert
        type={values.type as AlertProps['type']}
        header={opt(values.header)}
        dismissible={values.dismissible as boolean}
        onDismiss={() => setVisible(false)}
        action={values.action ? <Button>Ver detalhes</Button> : undefined}
      >
        {String(values.text)}
      </Alert>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Tipo', 'warning', [
      ['info', 'Informação', 'Algo útil saber.'],
      ['success', 'Sucesso', 'Deu certo.'],
      ['warning', 'Atenção', 'Pode dar problema.'],
      ['error', 'Erro', 'Algo falhou.'],
    ]),
    txt('header', 'Título', 'Fila quase cheia'),
    txt('text', 'Texto', 'Restam 10% da capacidade desta fila.', { prop: 'children' }),
    bool('dismissible', 'Pode fechar'),
    bool('action', 'Botão de ação', false, { prop: 'action' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mensagem <b>ligada a um trecho</b> da página, com um nível de urgência. Para o resultado de tarefas que vale para a
          página toda, use Flashbar.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Diz o que houve e o que fazer.', node: <Demo values={{ type: 'warning', header: 'Fila quase cheia', text: 'Aumente a capacidade ou adicione consumidores.' }} /> },
          bad: { caption: 'Vago e sem saída.', node: <Demo values={{ type: 'error', text: 'Algo deu errado.' }} /> },
        },
      ]}
      tips={['Com vários avisos, ordene por urgência.', 'Ponha o aviso perto do que ele descreve.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Alert', ...(v.action ? ['Button'] : [])],
      extraImports: [!!v.dismissible && useStateImport],
      setup: [!!v.dismissible && 'const [visible, setVisible] = useState(true)', !!v.dismissible && 'if (!visible) return null'],
      body: [
        '<Alert',
        on('type', v.type !== 'info', `  type="${v.type}"`),
        on('header', v.header, `  header={${JSON.stringify(v.header)}}`),
        on('dismissible', v.dismissible, '  dismissible'),
        on('dismissible', v.dismissible, '  onDismiss={() => setVisible(false)}'),
        on('action', v.action, '  action={<Button>Ver detalhes</Button>}'),
        '>',
        `  {${JSON.stringify(v.text)}}`,
        '</Alert>',
      ],
    }),
  props: propTable<AlertProps>()([
    { name: 'type', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: 'Nível.' },
    { name: 'header', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Mensagem.' },
    { name: 'dismissible', type: 'boolean', default: '—', description: 'Mostra o botão de fechar.' },
    { name: 'onDismiss', type: '() => void', default: '—', description: 'Fechar.' },
    { name: 'action', type: 'ReactNode', default: '—', description: 'Ação à direita.' },
    { name: 'buttonText', type: 'string', default: '—', description: 'Botão simples, sem montar o `action`.' },
    { name: 'onButtonClick', type: '() => void', default: '—', description: 'Ação do botão simples.' },
  ]),
}

export default doc
