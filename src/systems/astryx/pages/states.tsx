import { Button } from '@astryxdesign/core/Button'
import { Switch } from '@astryxdesign/core/Switch'
import { useState } from 'react'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [on, setOn] = useState(true)

  return (
    <>
      <p>
        Os registros de design separam os estados por quem os provoca: a pessoa, o sistema ou um agente de IA. Parte desses
        registros ainda é rascunho, e o de agentes está quase todo em aberto.
      </p>

      <Section title="Provocados pela pessoa">
        <p>Passe o mouse, segure e navegue com Tab.</p>
        <div style={{ display: 'flex', gap: 'var(--spacing-3)', flexWrap: 'wrap', alignItems: 'center' }}>
          <Button label="Padrão" />
          <Button label="Principal" variant="primary" />
          <Button label="Carregando" isLoading />
          <Button label="Desativado" isDisabled />
          <Switch label="Ligado" value={on} onChange={setOn} />
        </div>
        <Points items={['Ao segurar, o próprio controle escurece; soltou, some.', 'Desativado não reage.', 'Pressionar não apaga a marca de selecionado.']} />
      </Section>

      <Section title="Provocados pelo sistema">
        <Table
          head={['Estado', 'Como aparece']}
          rows={[
            ['Indisponível', 'Apagado e sem interação; o motivo fica disponível quando preciso'],
            ['Carregando', 'Esqueleto com o formato do que vem'],
            ['Processando', 'Indicador no próprio controle, sem mudar o tamanho'],
            ['Estado discreto', 'Fundo suave da cor, com ícone ou texto (avisos no fluxo, campos)'],
            ['Estado forte', 'Fundo cheio, para selos e urgências'],
            ['Passageiro', 'Superfície invertida que some (toast, dica)'],
          ]}
        />
      </Section>

      <Section title="Princípios">
        <Cards
          items={[
            { title: 'Manter o contexto', text: 'Quem espera ou vê um erro continua sabendo do que se trata.' },
            { title: 'Não depender de cor', text: 'Todo estado tem também ícone, texto ou forma.' },
            { title: 'Destaque proporcional', text: 'Quanto mais persistente e urgente, mais visível.' },
            { title: 'Sem pulos', text: 'A espera reserva o espaço do conteúdo.' },
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://github.com/meta/astryx/blob/main/docs/design/system-states.md' }

export default page
