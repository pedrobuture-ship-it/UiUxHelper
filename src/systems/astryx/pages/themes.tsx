import { Cards, Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Um tema é o conjunto de valores dos tokens, mais ajustes opcionais nos componentes. Trocar o tema muda cores,
        fontes, cantos e movimento sem tocar no código das telas. Para ver os sete lado a lado, abra o componente{' '}
        <b>Theme</b>, em Utilitários.
      </p>

      <Section title="Temas publicados">
        <Table
          head={['Pacote', 'Caráter', 'Fontes']}
          rows={[
            [<code>theme-neutral</code>, 'Discreto e mínimo; bom ponto de partida', 'Figtree'],
            [<code>theme-butter</code>, 'Superfícies douradas com azul', 'Sarina e Outfit'],
            [<code>theme-chocolate</code>, 'Marrons e bege', 'Fraunces e Albert Sans'],
            [<code>theme-gothic</code>, 'Só escuro, azul-acinzentado', 'Fustat, com Manufacturing Consent em destaques'],
            [<code>theme-matcha</code>, 'Verdes botânicos', 'DM Sans e Playwrite US Trad'],
            [<code>theme-stone</code>, 'Tons de pedra e ardósia', 'Montserrat e Figtree'],
            [<code>theme-y2k</code>, 'Pop dos anos 2000', 'Poppins e Crimson Text'],
          ]}
        />
        <p>Todos ficam no escopo @astryxdesign e trazem o tema compilado (/built), o CSS (/theme.css) e as fontes (/fonts.css).</p>
      </Section>

      <Section title="Aplicar">
        <Snippet
          code={`import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@astryxdesign/theme-neutral/theme.css';
import '@astryxdesign/theme-neutral/fonts.css';
import {Theme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';

<Theme theme={neutralTheme} mode="system">
  <App />
</Theme>`}
        />
        <Points
          items={[
            'mode aceita light, dark e system (padrão, segue o sistema).',
            'O Theme define os tokens, mas não pinta o fundo da página: o AppShell pinta. Sem ele, aplique --color-background-body no body.',
            'Temas podem ser aninhados, por exemplo uma barra lateral escura numa tela clara.',
          ]}
        />
      </Section>

      <Section title="Criar o seu">
        <Snippet
          code={`import {defineTheme} from '@astryxdesign/core/theme';

export const marca = defineTheme({
  name: 'marca',
  typography: {scale: {base: 14, ratio: 1.2}},
  motion: {tempo: 0.85, character: 'crisp'},
  tokens: {
    '--color-accent': ['#0a5c36', '#7ed9a8'], // [claro, escuro]
  },
});`}
        />
        <Cards
          items={[
            { title: 'Em tempo de execução', text: 'defineTheme() injeta o CSS no navegador. Serve para editores de tema e protótipos; ajustes de componentes podem piscar com renderização no servidor.' },
            { title: 'Compilado', text: 'astryx theme build gera CSS e objeto prontos. É o recomendado para produção.' },
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/theme' }

export default page
