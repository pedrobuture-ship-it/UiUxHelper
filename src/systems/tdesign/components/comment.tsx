import { Avatar, Button, Comment, type CommentProps } from 'tdesign-react'
import { ChatIcon, ThumbUpIcon } from 'tdesign-icons-react'
import { useState } from 'react'
import { jsx, line, propTable, raw } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [likes, setLikes] = useState(2)
  return (
    <div className="td-full" style={{ maxWidth: 420, margin: '0 auto' }}>
      <Comment
        avatar={v.avatar ? <Avatar>BR</Avatar> : undefined}
        author="Bruno Reis"
        datetime={v.date ? 'há 2 horas' : undefined}
        content="O relatório ficou claro. Dá para incluir o mês anterior?"
        quote={v.quote ? 'Ana: segue o relatório de março.' : undefined}
        actions={
          v.actions
            ? [
                <Button key="like" variant="text" size="small" theme="default" icon={<ThumbUpIcon />} onClick={() => setLikes(likes + 1)} aria-label="Curtir">
                  {likes}
                </Button>,
                <Button key="reply" variant="text" size="small" theme="default" icon={<ChatIcon />}>
                  Responder
                </Button>,
              ]
            : undefined
        }
        reply={v.reply ? <Comment avatar={v.avatar ? <Avatar>AL</Avatar> : undefined} author="Ana Lima" datetime={v.date ? 'há 1 hora' : undefined} content="Incluo ainda hoje." /> : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('avatar', 'Avatar', true, { prop: 'avatar' }),
    bool('date', 'Data', true, { prop: 'datetime' }),
    bool('actions', 'Ações', true, { prop: 'actions' }),
    bool('quote', 'Citação', false, { prop: 'quote' }),
    bool('reply', 'Resposta', false, { prop: 'reply' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Comment mostra <b>opiniões e conversas sobre um conteúdo</b>: quem disse, quando e o quê.</>}
      sections={[
        {
          title: 'Quem e quando',
          good: { caption: 'Autor e data dão contexto ao recado.', node: <Comment avatar={<Avatar>BR</Avatar>} author="Bruno Reis" datetime="ontem" content="Aprovado." /> },
          bad: { caption: 'Sem autor, não se sabe a quem responder.', node: <Comment content="Aprovado." /> },
        },
      ]}
      tips={['Os comentários ficam abaixo do que está sendo discutido.', 'Numa leitura que pede foco, podem ir para um Drawer.', 'Muitos comentários: carregue aos poucos, com Loading.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Comment', ...(v.avatar ? ['Avatar'] : []), ...(v.actions ? ['Button'] : [])],
      extraImports: [icons(!!v.actions && 'ThumbUpIcon', !!v.actions && 'ChatIcon')],
      body: jsx('Comment', [
        raw('avatar', v.avatar, 'avatar={<Avatar>BR</Avatar>}'),
        line('author="Bruno Reis"'),
        raw('date', v.date, 'datetime="há 2 horas"'),
        line('content="O relatório ficou claro. Dá para incluir o mês anterior?"'),
        raw('quote', v.quote, 'quote="Ana: segue o relatório de março."'),
        ...(v.actions
          ? lines(
              ['actions={[', 'actions'],
              ['  <Button key="like" variant="text" size="small" icon={<ThumbUpIcon />} aria-label="Curtir">2</Button>,', 'actions'],
              ['  <Button key="reply" variant="text" size="small" icon={<ChatIcon />}>Responder</Button>,', 'actions'],
              [']}', 'actions'],
            )
          : []),
        raw('reply', v.reply, 'reply={<Comment author="Ana Lima" content="Incluo ainda hoje." />}'),
      ]),
    }),
  props: propTable<CommentProps>()([
    { name: 'author', type: 'TNode', default: '—', description: 'Quem escreveu.' },
    { name: 'avatar', type: 'TNode', default: '—', description: 'Imagem de quem escreveu.' },
    { name: 'datetime', type: 'TNode', default: '—', description: 'Quando.' },
    { name: 'content', type: 'TNode', default: '—', description: 'O comentário.' },
    { name: 'actions', type: 'TNode[]', default: '—', description: 'Curtir, responder etc.' },
    { name: 'quote', type: 'TNode', default: '—', description: 'Trecho citado.' },
    { name: 'reply', type: 'TNode', default: '—', description: 'Respostas abaixo.' },
  ]),
}

export default doc
