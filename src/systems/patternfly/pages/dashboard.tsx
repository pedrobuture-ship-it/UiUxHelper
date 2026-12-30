import {
  Card, CardBody, CardFooter, CardTitle, DescriptionList, DescriptionListDescription, DescriptionListGroup, DescriptionListTerm, Gallery, Label, LabelGroup,
  Progress, Button,
} from '@patternfly/react-core'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Um <b>painel</b> dá a visão geral das principais medidas. É feito de cartões (um assunto cada) numa grade.
      </p>

      <Section title="Exemplo">
        <Gallery hasGutter minWidths={{ default: '200px' }}>
          <Card isCompact>
            <CardTitle>12 nós</CardTitle>
            <CardBody>
              <LabelGroup aria-label="Estado dos nós">
                <Label status="success">9 ok</Label>
                <Label status="danger">1 parado</Label>
                <Label status="warning">2 com aviso</Label>
              </LabelGroup>
            </CardBody>
          </Card>
          <Card isCompact>
            <CardTitle>Armazenamento</CardTitle>
            <CardBody>
              <Progress value={68} title="680 GiB de 1.000 GiB" />
            </CardBody>
            <CardFooter>
              <Button variant="link" isInline>Ver volumes</Button>
            </CardFooter>
          </Card>
          <Card isCompact>
            <CardTitle>Detalhes</CardTitle>
            <CardBody>
              <DescriptionList isCompact>
                <DescriptionListGroup>
                  <DescriptionListTerm>Nome</DescriptionListTerm>
                  <DescriptionListDescription>producao</DescriptionListDescription>
                </DescriptionListGroup>
                <DescriptionListGroup>
                  <DescriptionListTerm>Versão</DescriptionListTerm>
                  <DescriptionListDescription>4.2</DescriptionListDescription>
                </DescriptionListGroup>
              </DescriptionList>
            </CardBody>
          </Card>
        </Gallery>
      </Section>

      <Section title="Cartões prontos">
        <Table
          head={['Cartão', 'Mostra']}
          rows={[
            ['Status agregado', 'O total no título e quantos estão bem ou com problema (só contagens acima de zero).'],
            ['Tendência', 'O valor atual e sua evolução, em geral com sparkline; filtro de período no canto.'],
            ['Utilização', 'Quanto de um total está em uso: barra ou rosca.'],
            ['Detalhes', 'Pares de atributo e valor.'],
            ['Eventos', 'Lista no tempo, com filtro.'],
          ]}
        />
      </Section>

      <Section title="Passo a passo">
        <Cards
          items={[
            { title: '1. Listar', text: 'Que perguntas o painel responde e que cartões isso pede.' },
            { title: '2. Priorizar', text: 'O que serve a mais casos vem antes, o que importa no celular.' },
            { title: '3. Dimensionar', text: 'Pequeno, médio ou grande, pelo formato e volume dos dados.' },
            { title: '4. Organizar', text: 'Colunas iguais, com o mesmo espaçamento; três ou quatro é o comum.' },
            { title: '5. Preencher', text: 'Ponha o conteúdo real e ajuste.' },
            { title: '6. Repetir', text: 'Reorganize até funcionar.' },
          ]}
        />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Cartão que cresce (eventos) tem altura máxima e rolagem.',
            'Um “dashbar” é um painel menor no topo de uma tela, só com o essencial para agir.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/patterns/dashboard' }

export default page
