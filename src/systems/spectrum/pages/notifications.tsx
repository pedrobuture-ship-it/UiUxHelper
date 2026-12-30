import { ActionButton, AlertDialog, Button, Content, DialogTrigger, Heading, InlineAlert, ToastContainer, ToastQueue } from '@react-spectrum/s2'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Page() {
  const [deleted, setDeleted] = useState(false)

  return (
    <>
      <p>
        Quanto mais um aviso interrompe, mais raro ele deve ser. O React Spectrum 2 oferece três: o <b>toast</b>, o <b>alerta no corpo</b> e o <b>diálogo de alerta</b>.
      </p>

      <Section title="Qual usar">
        <Table
          head={['Situação', 'Componente', 'Interrompe?']}
          rows={[
            ['Confirmar que algo deu certo', 'Toast', 'Não'],
            ['Condição ligada a um trecho da tela', 'InlineAlert', 'Não'],
            ['Decisão antes de continuar, ou ação que destrói', 'AlertDialog', 'Sim'],
            ['Ajuda sobre um campo', 'Texto de ajuda ou ContextualHelp', 'Não'],
            ['Contagem de novidades', 'NotificationBadge', 'Não'],
          ]}
        />
      </Section>

      <Section title="Experimente">
        <Live>
          <ToastContainer />
          <Button variant="secondary" onPress={() => ToastQueue.positive('Arquivo enviado', { timeout: 5000 })}>
            Mostrar toast
          </Button>
          <DialogTrigger>
            <ActionButton>Excluir álbum</ActionButton>
            <AlertDialog title="Excluir o álbum" variant="destructive" primaryActionLabel="Excluir" cancelLabel="Cancelar" onPrimaryAction={() => setDeleted(true)}>
              As 24 fotos do álbum serão apagadas. Não dá para desfazer.
            </AlertDialog>
          </DialogTrigger>
        </Live>
        {deleted && <p role="status">Álbum excluído (é só uma demonstração).</p>}
        <Live className="sp-col">
          <InlineAlert variant="notice">
            <Heading>Espaço quase no fim</Heading>
            <Content>Você usou 9 dos 10 GB. Apague arquivos ou amplie o plano.</Content>
          </InlineAlert>
        </Live>
      </Section>

      <Section title="Toast">
        <Points
          items={[
            'Menos de duas linhas e uma ação só; o botão de fechar já vem.',
            'Fica embaixo, no centro; mude só se atrapalhar.',
            'Evite vários de uma vez.',
            'Sem ação, só some sozinho se você definir timeout, de no mínimo 5 segundos; com ação, não some.',
            'Tom direto, sem comemoração nem venda.',
          ]}
        />
      </Section>

      <Section title="Diálogo de alerta">
        <Points
          items={[
            'Um por vez, nunca um dentro de outro.',
            'O título diz o efeito, sem pergunta do tipo “Tem certeza?”.',
            'O botão repete o verbo do título: “Excluir”, não “Sim”.',
            'No máximo três botões, o mais importante por último.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/content/writing-for-errors' }

export default page
