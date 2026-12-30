import { Button, FormControl, Stack, Text, TextInput, ToggleSwitch } from '@primer/react'
import { InlineMessage } from '@primer/react/experimental'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Explicit() {
  const [bio, setBio] = useState('Desenvolvo interfaces.')
  const [saved, setSaved] = useState(false)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSaved(true)
      }}
      style={{ maxWidth: 320 }}
    >
      <Stack gap="normal">
        <FormControl>
          <FormControl.Label>Biografia</FormControl.Label>
          <TextInput block value={bio} onChange={(e) => (setBio(e.target.value), setSaved(false))} />
        </FormControl>
        <div className="row">
          <Button type="submit" variant="primary">
            Salvar perfil
          </Button>
          <Button onClick={() => (setBio('Desenvolvo interfaces.'), setSaved(false))}>Cancelar</Button>
          {saved && <InlineMessage variant="success">Salvo</InlineMessage>}
        </div>
      </Stack>
    </form>
  )
}

function Automatic() {
  const [on, setOn] = useState(false)
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <Text id="rotulo-perfil-privado" weight="semibold">
        Perfil privado
      </Text>
      <ToggleSwitch aria-labelledby="rotulo-perfil-privado" checked={on} onClick={() => setOn(!on)} buttonLabelOn="Ligado" buttonLabelOff="Desligado" />
    </div>
  )
}

function Page() {
  return (
    <>
      <p>
        Salvar precisa ser <b>claro e confiável</b>. A regra é começar pelo salvamento explícito e não misturar os dois
        jeitos no mesmo formulário.
      </p>

      <Section title="Explícito: com botão">
        <Explicit />
        <Points
          items={[
            'Obrigatório para texto, grupos de caixas ou rádios e listas de escolha.',
            'Enter também envia.',
            'Se falhar, o que a pessoa digitou continua lá.',
            'O botão fica sempre ativo, mesmo sem mudanças ou com erro.',
          ]}
        />
      </Section>

      <Section title="Automático: na hora">
        <Automatic />
        <p>Para controles de efeito imediato, como interruptores, deixando claro que já valeu.</p>
      </Section>

      <Section title="Onde fica o botão">
        <Table
          head={['Situação', 'Posição']}
          rows={[
            ['Formulário comum', 'Embaixo à esquerda; cancelar à direita dele'],
            ['Diálogo', 'Embaixo à direita; cancelar à esquerda'],
            ['Comentário', 'À direita, abaixo do campo'],
            ['Edição no lugar', 'Colado no campo'],
          ]}
        />
        <p>Um botão de salvar por formulário, com verbo e, se ajudar, o nome do item: “Salvar perfil”.</p>
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/saving/' } satisfies PageDoc
