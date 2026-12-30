import { BrMessage, type BrMessageProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const statuses = {
  info: 'Algo que vale saber, sem urgência.',
  success: 'A ação deu certo.',
  warning: 'Pede atenção antes de seguir.',
  danger: 'Deu errado, ou algo grave.',
}

const toProps = (v: Values): BrMessageProps => ({
  status: v.status as BrMessageProps['status'],
  category: v.category as BrMessageProps['category'],
  title: String(v.title) || undefined,
  inlineTitle: v.inlineTitle as boolean,
  closable: v.closable as boolean,
  message: String(v.message),
})

const doc: ComponentDoc = {
  controls: [
    variant('status', 'Situação', 'info', statuses),
    choice('category', 'Categoria', 'message', [
      ['message', 'Mensagem', 'Aviso da página.'],
      ['feedback', 'Feedback', 'Compacto, junto de um campo.'],
    ]),
    txt('title', 'Título', 'Atendimento suspenso'),
    txt('message', 'Texto', 'Voltamos na segunda-feira, às 8h.'),
    bool('inlineTitle', 'Título na mesma linha'),
    bool('closable', 'Pode fechar'),
  ],
  // Fechar esconde o aviso; a chave traz de volta quando o painel muda.
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 420, textAlign: 'left' }}>
      <BrMessage key={JSON.stringify(values)} {...toProps(values)} />
    </div>
  ),
  Sample: ({ option }) => <BrMessage category="feedback" status={option as BrMessageProps['status']} message="Aviso" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mensagem informa o <b>resultado de uma ação</b> ou uma condição do serviço, dentro da própria página.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'O que houve e o que fazer.', node: <BrMessage status="danger" message="O arquivo passa de 2 MB. Envie uma versão menor." /> },
          bad: { caption: 'Código de erro não orienta ninguém.', node: <BrMessage status="danger" message="Erro 0x80004005." /> },
        },
      ]}
      tips={['Coloque perto do que causou o aviso.', 'Erro que impede continuar não deve sumir sozinho.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrMessage'],
      body: jsx('BrMessage', [
        str('status', v.status),
        str('category', v.category, 'message'),
        !!v.title && str('title', v.title),
        str('message', v.message),
        flag('inlineTitle', v.inlineTitle),
        flag('closable', v.closable),
      ]),
    }),
  props: propTable<BrMessageProps>()([
    { name: 'status', type: "'info' | 'success' | 'warning' | 'danger'", default: '—', description: 'Cor e ícone.' },
    { name: 'category', type: "'message' | 'feedback'", default: '—', description: 'Aviso de página ou retorno de campo.' },
    { name: 'message', type: 'ReactNode', default: '—', description: 'O texto.' },
    { name: 'title', type: 'string', default: '—', description: 'Título.' },
    { name: 'inlineTitle', type: 'boolean', default: 'false', description: 'Título na mesma linha.' },
    { name: 'closable', type: 'boolean', default: 'false', description: 'Botão de fechar.' },
  ]),
}

export default doc
