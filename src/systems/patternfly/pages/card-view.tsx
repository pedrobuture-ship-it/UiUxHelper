import { Card, CardBody, CardHeader, CardTitle, Gallery, Label } from '@patternfly/react-core'
import { useState } from 'react'
import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const projects = [['loja-online', 'success', 'Saudável'], ['catalogo', 'warning', 'Atenção'], ['relatorios', 'success', 'Saudável'], ['busca', 'danger', 'Com erro']] as const

function Page() {
  const [selected, setSelected] = useState<string[]>([])
  return (
    <>
      <p>
        A <b>visão em cartões</b> é uma galeria para percorrer e comparar objetos, cada cartão resumindo um deles e levando
        aos detalhes.
      </p>

      <Section title="Experimentar">
        <Gallery hasGutter minWidths={{ default: '180px' }}>
          {projects.map(([name, status, text]) => (
            <Card key={name} isCompact isSelectable isSelected={selected.includes(name)}>
              <CardHeader
                selectableActions={{
                  selectableActionId: `pf-cartao-${name}`,
                  selectableActionAriaLabel: `Selecionar ${name}`,
                  name: `pf-cartao-${name}`,
                  onChange: (_, on) => setSelected(on ? [...selected, name] : selected.filter((n) => n !== name)),
                }}
              >
                <CardTitle>{name}</CardTitle>
              </CardHeader>
              <CardBody>
                <Label status={status}>{text}</Label>
              </CardBody>
            </Card>
          ))}
        </Gallery>
        <p role="status">{selected.length ? `${selected.length} ${selected.length > 1 ? 'selecionados' : 'selecionado'}` : 'Nenhum selecionado'}</p>
      </Section>

      <Section title="Quando usar">
        <Points
          items={[
            'Os itens se reconhecem por uma imagem ou gráfico, ou há muitos a resumir.',
            'Nunca para facilitar a leitura de muito texto: aí é tabela ou lista.',
          ]}
        />
      </Section>

      <Section title="Fundo">
        <Cards
          items={[
            { title: 'Branco', text: 'Quando a visão pode mudar (vira tabela) ou um cartão abre um painel. Cartões planos.' },
            { title: 'Cinza', text: 'Quando a página é só de cartões. Cartões com sombra, o padrão.' },
          ]}
        />
      </Section>

      <Section title="Ações">
        <Cards
          items={[
            { title: 'De um cartão', text: 'No corpo ou rodapé: botão secundário se são poucos cartões, link se são muitos.' },
            { title: 'Várias por cartão', text: 'Num menu de três pontos, no alto à direita.' },
            { title: 'Em vários cartões', text: 'Na barra de ferramentas, com caixa de seleção em cada um.' },
            { title: 'Criar outro', text: 'Um cartão com estado vazio pequeno, além do botão na barra.' },
          ]}
        />
      </Section>

      <Section title="Também">
        <Points items={['Com cartões expansíveis, ofereça “expandir todos” no alto à esquerda.', 'Com várias páginas, ponha a paginação no rodapé.', 'No celular, um cartão por linha.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/patterns/card-view' }

export default page
