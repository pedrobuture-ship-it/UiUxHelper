import { Cards, Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Tokens } from '../tokens'

const css = `.cartao {
  padding: var(--pf-t--global--spacer--md);
  border-radius: var(--pf-t--global--border--radius--medium);
  background: var(--pf-t--global--background--color--secondary--default);
  color: var(--pf-t--global--text--color--regular);
  box-shadow: var(--pf-t--global--box-shadow--sm);
}`

const react = `import { t_global_spacer_md } from '@patternfly/react-tokens'

// t_global_spacer_md.name  → '--pf-t--global--spacer--md'
// t_global_spacer_md.value → '1rem'
// t_global_spacer_md.var   → 'var(--pf-t--global--spacer--md)'
<div style={{ padding: t_global_spacer_md.var }}>…</div>`

function Page({ dark }: { dark: boolean }) {
  return (
    <>
      <p>
        <b>Token</b> é o nome de uma decisão de design. No PatternFly 6 são variáveis CSS começadas em{' '}
        <code>--pf-t--</code>, geradas a partir do Figma, e todos os componentes, gráficos e extensões são feitos com elas.
      </p>

      <Section title="As três camadas">
        <Cards
          items={[
            { title: 'Paleta', text: 'As cores cruas, numeradas. Não use direto: sempre há um token melhor.' },
            { title: 'Base', text: 'Valores numerados (100, 200…). Só quando nenhum semântico servir.' },
            { title: 'Semântico', text: 'O nome diz a função e não termina em número. É o que se usa, e já vem com tema escuro.' },
          ]}
        />
      </Section>

      <Section title="Como ler um nome">
        <p>
          <code>--pf-t--[escopo]--[componente]--[propriedade]--[conceito]--[variante]--[estado]</code>
        </p>
        <Table
          head={['Parte', 'Exemplos', 'O que diz']}
          rows={[
            ['Escopo', <code>global, chart</code>, 'Se vale para tudo ou só para gráficos.'],
            ['Componente', <code>background, text, border, spacer</code>, 'Onde se aplica.'],
            ['Propriedade', <code>color, size, radius, width</code>, 'O atributo.'],
            ['Conceito', <code>primary, status, nonstatus, action</code>, 'A ideia por trás.'],
            ['Variante', <code>sm, lg, danger, on-brand</code>, 'Tamanho, status ou a cor que vai sobre outra.'],
            ['Estado', <code>default, hover, clicked</code>, 'A situação.'],
          ]}
        />
      </Section>

      <Section title="Alguns semânticos">
        <p>Valores lidos do pacote, no tema atual. Clique no nome para copiar.</p>
        <Tokens
          dark={dark}
          rows={[
            ['global--background--color--primary--default', 'Fundo principal.'],
            ['global--text--color--regular', 'Texto comum.'],
            ['global--color--brand--default', 'Cor de marca: ação principal.'],
            ['global--border--color--default', 'Bordas.'],
            ['global--spacer--md', 'Espaço médio.'],
            ['global--border--radius--medium', 'Canto de cartões.'],
          ]}
        />
      </Section>

      <Section title="No CSS">
        <Snippet code={css} />
      </Section>

      <Section title="No React">
        <Snippet code={react} />
        <p>Os valores que o pacote exporta em JavaScript são os do tema claro; no estilo, prefira o <code>.var</code>.</p>
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Escolha pela função, não pela cor que você vê hoje.',
            'Não use os tokens com dark no nome: o próprio tema escuro os aplica.',
            'Teste nos dois temas e compare com um componente parecido.',
            'Componentes prontos quase nunca pedem token: use-os quando sair das opções que já existem.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/design-tokens/develop' }

export default page
