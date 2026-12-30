import { useEffect } from 'react'
import { Alert, Button, DialogPlugin, MessagePlugin, NotificationPlugin } from 'tdesign-react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { usePortal } from '../context'

function Page() {
  const attach = usePortal()
  // Os avisos ficam na camada da janela: ao sair da página, eles vão junto.
  useEffect(
    () => () => {
      MessagePlugin.closeAll()
      NotificationPlugin.closeAll()
    },
    [],
  )

  const message = () => MessagePlugin.success({ content: 'Arquivo salvo', attach })
  const notify = () => {
    // A notificação só aceita um elemento como destino.
    NotificationPlugin.info({ title: 'Relatório pronto', content: 'Ele está na pasta Documentos.', closeBtn: true, duration: 6000, attach: attach() as unknown as string })
  }
  const confirm = () => {
    const dialog = DialogPlugin.confirm({
      header: 'Excluir o projeto?',
      body: 'Os arquivos dele serão apagados.',
      theme: 'danger',
      confirmBtn: 'Excluir projeto',
      cancelBtn: 'Manter',
      attach,
      onConfirm: () => dialog.destroy(),
      onClose: () => dialog.destroy(),
    })
  }

  return (
    <>
      <p>
        Escolha o aviso por duas perguntas: ele <b>pode ser ignorado</b>? E está ligado a um <b>ponto da tela</b> ou à
        aplicação toda?
      </p>

      <Section title="Experimente">
        <div className="row">
          <Button variant="outline" onClick={message}>
            Mensagem
          </Button>
          <Button variant="outline" onClick={notify}>
            Notificação
          </Button>
          <Button variant="outline" theme="danger" onClick={confirm}>
            Diálogo
          </Button>
        </div>
        <Alert theme="info" message="Este é um Alert: fica no lugar, dentro do conteúdo, até a situação mudar." />
      </Section>

      <Section title="Qual usar">
        <Table
          head={['Aviso', 'Quando', 'Interrompe?']}
          rows={[
            ['Message', 'Retorno curto depois de uma ação; some sozinho.', 'Não'],
            ['Notification', 'Aviso do sistema com explicação, que pode pedir uma ação.', 'Não'],
            ['Alert', 'Informação importante, fixa no topo da página ou da área.', 'Não'],
            ['Popconfirm', 'Confirmar algo sem consequência grave, junto do botão.', 'Pouco'],
            ['Dialog', 'Decisão ou formulário que precisa de resposta.', 'Sim'],
            ['Drawer', 'Complemento ou tarefa lateral sem sair do lugar.', 'Em parte'],
          ]}
        />
      </Section>

      <Section title="Onde aparecem">
        <Points
          items={[
            'Message: no alto ao centro, no alto à direita ou embaixo à esquerda.',
            'Notification: nos cantos (alto à direita ou embaixo), sem uma cobrir a outra.',
            'Drawer: grande demais esconde o que a pessoa precisa consultar.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/components/message' }

export default page
