import { Avatar, Comment, type CommentProps } from 'tdesign-react'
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
    <div
      className="td-full"
      style={{ maxWidth: 420, margin: '0 auto' }}
      // O Comment já embrulha cada ação num Button: o clique (e o Enter) chega nele.
      onClick={(e) => (e.target as Element).closest('button')?.querySelector('[data-like]') && setLikes(likes + 1)}
    >
      <Comment
        avatar={v.avatar ? <Avatar>BR</Avatar> : undefined}
        author="Bruno Reis"
        datetime={v.date ? 'há 2 horas' : undefined}
        content="O relatório ficou claro. Dá para incluir o mês anterior?"
        quote={v.quote ? 'Ana: segue o relatório de março.' : undefined}
        actions={
          v.actions
            ? [
                <span key="like" data-like className="row" style={{ gap: 4 }}>
                  <ThumbUpIcon /> Curtir · {likes}
                </span>,
                <span key="reply" className="row" style={{ gap: 4 }}>
                  <ChatIcon /> Responder
                </span>,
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
      imports: ['Comment', ...(v.avatar ? ['Avatar'] : [])],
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
              ['  // o Comment já põe cada item dentro de um Button', 'actions'],
              ['  <span key="like"><ThumbUpIcon /> Curtir</span>,', 'actions'],
              ['  <span key="reply"><ChatIcon /> Responder</span>,', 'actions'],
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
    { name: 'actions', type: 'TNode[]', default: '—', description: 'Curtir, responder etc. Cada item vai dentro de um Button: passe só o conteúdo.' },
    { name: 'quote', type: 'TNode', default: '—', description: 'Trecho citado.' },
    { name: 'reply', type: 'TNode', default: '—', description: 'Respostas abaixo.' },
  ]),
}

export default doc
