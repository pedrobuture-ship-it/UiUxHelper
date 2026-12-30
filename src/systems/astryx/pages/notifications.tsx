import { AlertDialog } from '@astryxdesign/core/AlertDialog'
import { Banner } from '@astryxdesign/core/Banner'
import { Button } from '@astryxdesign/core/Button'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { useToast } from '@astryxdesign/core/Toast'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const toast = useToast()
  const [banner, setBanner] = useState(false)
  const [asking, setAsking] = useState(false)

  return (
    <>
      <p>Quanto mais urgente e persistente o assunto, mais destaque ele ganha. O meio errado esconde o importante ou interrompe à toa.</p>

      <Section title="Qual usar">
        <Table
          head={['Situação', 'Componente']}
          rows={[
            ['Confirmar que algo deu certo', 'Toast'],
            ['Aviso que fica até alguém agir', 'Banner'],
            ['Confirmar algo destrutivo ou sem volta', 'AlertDialog'],
            ['Erro num campo', 'status do campo'],
            ['Estado de um item', 'StatusDot, Token ou, se pede atenção, Badge'],
          ]}
        />
      </Section>

      <Section title="Experimente">
        <VStack gap={3}>
          <HStack gap={2} wrap="wrap">
            <Button label="Toast" onClick={() => toast({ body: 'Alterações salvas.' })} />
            <Button label="Banner" onClick={() => setBanner(true)} />
            <Button label="Confirmação" variant="destructive" onClick={() => setAsking(true)} />
          </HStack>
          {banner && <Banner status="warning" title="Atenção: o armazenamento está quase cheio" isDismissable onDismiss={() => setBanner(false)} />}
        </VStack>
        <AlertDialog
          isOpen={asking}
          onOpenChange={setAsking}
          title="Excluir o projeto?"
          description="Os arquivos dele serão apagados e não poderão ser recuperados."
          cancelLabel="Manter"
          actionLabel="Excluir projeto"
          onAction={() => setAsking(false)}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Toast some sozinho: nada de texto longo nem de erro crítico nele. O de erro fica até ser fechado.',
            'Não empilhe vários banners do mesmo tipo: junte numa mensagem.',
            'Diga o tipo do aviso no título; o ícone é decorativo para o leitor de tela.',
            'Selo verde em todas as linhas não destaca nada.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/components/Toast' }

export default page
