import { Cards, Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const code = `.cartao {
  padding: var(--spacing-scale-2x);
  border-radius: var(--surface-rounder-md);
  background: var(--background);
  color: var(--color);
  box-shadow: var(--surface-shadow-sm);
}`

function Page() {
  return (
    <>
      <p>
        <b>Token</b> é o nome de uma decisão de design. No GOV.BR são variáveis CSS, que chegam junto com o pacote{' '}
        <code>@govbr-ds/core</code>: não há provedor de tema em JavaScript.
      </p>

      <Section title="Usar no seu CSS">
        <Snippet code={code} />
      </Section>

      <Section title="Como ler um nome">
        <Table
          head={['Família', 'Exemplo', 'O que é']}
          rows={[
            ['Cor pura', <code>--blue-warm-vivid-70</code>, 'Matiz e degrau, de 5 (claro) a 90 (escuro).'],
            ['Cor por papel', <code>--interactive</code>, 'Para que a cor serve.'],
            ['Espaço', <code>--spacing-scale-2x</code>, 'Múltiplo de 8px.'],
            ['Superfície', <code>--surface-rounder-md</code>, 'Canto, borda, sombra e opacidade.'],
            ['Texto', <code>--font-size-scale-up-02</code>, 'Degraus acima ou abaixo da base.'],
          ]}
        />
      </Section>

      <Section title="Claro e escuro">
        <p>
          O GOV.BR não troca um arquivo de tema: fala em <b>fundo claro</b> e <b>fundo escuro</b>. Os papéis têm versões{' '}
          <code>-light</code> e <code>-dark</code>, e a classe <code>inverted</code> ou <code>dark-mode</code> num componente
          escolhe a escura.
        </p>
        <Cards
          items={[
            { title: 'Fundo claro', text: '--background-light, --color-light, --interactive-light.' },
            { title: 'Fundo escuro', text: '--background-dark, --color-dark, --interactive-dark.' },
          ]}
        />
      </Section>

      <Section title="Como este site faz o tema escuro">
        <Points
          items={[
            'O CSS oficial é global; aqui cada seletor ganha o prefixo do quadro, para não vazar para as outras pastas.',
            'As regras oficiais de fundo escuro são aplicadas a todos os componentes de uma vez.',
            'Superfícies que o padrão mantém claras (cabeçalho, modal, mensagens) continuam claras.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/visao-geral' }

export default page
