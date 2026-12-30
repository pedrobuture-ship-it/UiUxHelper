import ButtonDropdown from '@cloudscape-design/components/button-dropdown'
import Button from '@cloudscape-design/components/button'
import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

// Da esquerda para a direita; a principal, de criar, fica no fim.
const all = ['Desativar', 'Ativar', 'Ver detalhes', 'Editar', 'Duplicar', 'Exportar', 'Excluir']

function Page() {
  const [count, setCount] = useState(3)
  const keep = count === 2 ? ['Editar', 'Excluir'] : count === 3 ? ['Ver detalhes', 'Editar', 'Excluir'] : all.slice(0, count)
  const secondary = all.filter((a) => keep.includes(a))
  const many = secondary.length + 1 > 5

  return (
    <>
      <p>
        <b>Ações globais</b> valem para um ou vários recursos e ficam no cabeçalho da página, da tabela ou dos cartões.{' '}
        <b>Ações no contexto</b> valem para um só item e ficam junto dele. Ofereça todas no global e repita no contexto as
        mais usadas.
      </p>

      <Section title="Quantos botões?">
        <Range label="Ações além de criar" value={count} min={2} max={7} onChange={setCount} />
        <div className="demo">
          <Container
            header={
              <Header
                variant="h2"
                actions={
                  <SpaceBetween direction="horizontal" size="xs">
                    {many ? (
                      <ButtonDropdown items={secondary.map((a) => ({ id: a, text: a }))}>Ações</ButtonDropdown>
                    ) : (
                      secondary.map((a) => <Button key={a}>{a}</Button>)
                    )}
                    <Button variant="primary">Criar fila</Button>
                  </SpaceBetween>
                }
              >
                Filas
              </Header>
            }
          >
            {many ? 'Mais de cinco: as ações secundárias vão para um menu.' : 'Poucas ações: um botão para cada.'}
          </Container>
        </div>
      </Section>

      <Section title="Ordem">
        <Points
          items={[
            'Ver detalhes, Editar, Excluir, Criar.',
            'Se a ação principal não é criar, ela fica por último.',
            'Outras ações entram entre Editar e Excluir.',
            'Ações que mudam o estado, como Ativar e Desativar, ficam mais à esquerda.',
            'No celular, com mais de uma ação secundária, considere o menu.',
          ]}
        />
      </Section>

      <Section title="Na linha de uma tabela">
        <Points
          items={[
            'Na última coluna, como ícone, link ou menu de ícone.',
            'Uma ou duas ações repetitivas podem ficar à mostra; mais que isso, num menu.',
            'Se a ação depende do estado do recurso, mostre a coluna de estado.',
          ]}
        />
      </Section>

      <Section title="Escolher uma opção">
        <Table
          head={['Controle', 'Quando']}
          rows={[
            ['Toggle', 'ligar ou desligar, com efeito imediato'],
            ['Checkbox', 'ligar ou desligar uma opção dentro de um formulário'],
            ['Radio group', 'uma opção entre poucas'],
            ['Tiles', 'uma opção, comparando descrições'],
            ['Select', 'uma opção de uma lista'],
            ['Multiselect', 'várias opções de uma lista'],
            ['Autosuggest', 'texto livre com sugestões'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/actions/' }

export default page
