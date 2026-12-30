import { Button, Result, type ResultProps } from 'antd'
import { jsx, line, propTable, str } from '../../code'
import { bool, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    select('status', 'Situação', 'success', [['success', 'Sucesso'], ['info', 'Informação'], ['warning', 'Alerta'], ['error', 'Erro'], ['403', '403, sem permissão'], ['404', '404, não encontrado'], ['500', '500, falha no servidor']]),
    txt('title', 'Título', 'Pedido enviado'),
    txt('subTitle', 'Subtítulo', 'O número é 2026-014. Mandamos o recibo por e-mail.'),
    bool('extra', 'Ações', true),
  ],
  Preview: ({ values: v }) => (
    <Result
      status={(/^\d+$/.test(String(v.status)) ? Number(v.status) : v.status) as ResultProps['status']}
      title={String(v.title)}
      subTitle={String(v.subTitle) || undefined}
      extra={v.extra ? [<Button type="primary" key="ver">Ver pedido</Button>, <Button key="novo">Novo pedido</Button>] : undefined}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Tela inteira de <b>desfecho</b> de uma operação importante, ou de uma falha de acesso.</>}
      sections={[
        {
          title: 'E agora?',
          good: { caption: 'Diz o que aconteceu e oferece o próximo passo.', node: <p>Pedido enviado · Ver pedido</p> },
          bad: { caption: 'Um 404 sem saída.', node: <p>"Página não encontrada." e nada mais</p> },
        },
      ]}
      tips={['Resultado pequeno não merece a tela toda: use message.', 'Em erro, explique como resolver.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.extra ? ['Button', 'Result'] : ['Result'],
      body: jsx('Result', [
        line(`status="${v.status}"`, 'status'),
        str('title', v.title, ''),
        str('subTitle', v.subTitle, ''),
        !!v.extra && { key: 'extra', text: 'extra={<Button type="primary">Ver pedido</Button>}' },
      ]),
    }),
  props: propTable<ResultProps>()([
    { name: 'status', type: "'success' | 'error' | 'info' | 'warning' | 403 | 404 | 500", default: "'info'", description: 'Ícone e cor.' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'O desfecho.' },
    { name: 'subTitle', type: 'ReactNode', default: '—', description: 'Detalhe.' },
    { name: 'extra', type: 'ReactNode', default: '—', description: 'Ações.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone próprio.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo abaixo.' },
  ]),
}

export default doc
