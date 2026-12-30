import { ActionButton, Button, Checkbox, TextField, ToggleButton } from '@react-spectrum/s2'
import { useState } from 'react'
import { Cards, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'
import { token } from '../tokens'

function Page({ dark }: { dark: boolean }) {
  const [state, setState] = useState<'enabled' | 'disabled'>('enabled')
  const off = state === 'disabled'

  return (
    <>
      <p>
        A <b>cor</b> é o principal sinal de estado, numa progressão igual para todos: padrão, mouse em cima, apertado e foco pelo teclado. Desativado, selecionado
        e arrastado têm regras próprias.
      </p>

      <Section title="Experimente">
        <p>Passe o mouse, aperte, e chegue com Tab para ver o foco.</p>
        <Segmented label="Situação" value={state} options={[['enabled', 'Ativado'], ['disabled', 'Desativado']]} onChange={setState} />
        <Live>
          <Button variant="accent" isDisabled={off}>
            Publicar
          </Button>
          <ActionButton isDisabled={off}>Editar</ActionButton>
          <ToggleButton isDisabled={off} defaultSelected>
            Negrito
          </ToggleButton>
          <Checkbox isDisabled={off}>Avisar o time</Checkbox>
          <TextField aria-label="Nome" defaultValue="Catálogo" isDisabled={off} />
        </Live>
      </Section>

      <Section title="O que muda">
        <Cards
          items={[
            { title: 'Apertado', text: 'Alguns componentes encolhem um pouco, em vez de só trocar de cor, como se fossem pressionados.' },
            { title: 'Desativado', text: 'Segue o padrão do sistema; o campo de texto mantém o contorno.' },
            { title: 'Selecionado', text: 'Por padrão, preenchimento escuro (gray-800). A versão com cor de destaque é para quando há um único objetivo claro.' },
            { title: 'Arrastado', text: 'Ganha uma sombra própria.' },
          ]}
        />
      </Section>

      <Section title="Contorno de foco">
        <Table
          head={['Token', 'Valor']}
          rows={['focus-indicator-thickness', 'focus-indicator-gap', 'focus-indicator-color'].map((name) => [<code>{name}</code>, <code>{token(name, dark ? 'dark' : 'light')}</code>])}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/behavior/states' }

export default page
