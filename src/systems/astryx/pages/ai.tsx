import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O Astryx foi pensado para pessoas e assistentes de programação usarem a mesma referência. A ferramenta de linha de
        comando responde com a documentação instalada no projeto, o que evita propriedades inventadas.
      </p>

      <Section title="Comandos úteis">
        <Table
          head={['Comando', 'Faz']}
          rows={[
            [<code>npx astryx component</code>, 'Lista os componentes'],
            [<code>npx astryx component Button</code>, 'Importação, uso e props'],
            [<code>npx astryx docs tokens</code>, 'Referência dos tokens'],
            [<code>npx astryx template --list</code>, 'Modelos de página'],
            [<code>npx astryx build "painel de pedidos"</code>, 'Sugere o modelo de partida e os componentes'],
            [<code>npx astryx theme list</code>, 'Temas disponíveis'],
          ]}
        />
      </Section>

      <Section title="Preparar o assistente">
        <Snippet code="npx astryx init --features agents" />
        <Points
          items={[
            'O comando escreve instruções no AGENTS.md do projeto (e no CLAUDE.md ou GEMINI.md quando cabe).',
            'O bloco entre os marcadores é da ferramenta; o resto do arquivo não é alterado. Leia o que foi escrito antes de aceitar.',
            'Depois de atualizar os pacotes, rode o upgrade para renovar o bloco.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/working-with-ai' }

export default page
