import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O Astryx pede React 19 ou mais novo. O CSS vem pronto: não é preciso configurar plugin de compilação. O pacote de
        estilos StyleX é dependência par do núcleo.
      </p>

      <Section title="Instalar">
        <Snippet code="npm install @astryxdesign/core @stylexjs/stylex @astryxdesign/theme-neutral @astryxdesign/cli" />
      </Section>

      <Section title="CSS e tema">
        <Snippet
          code={`/* globals.css */
@import '@astryxdesign/core/reset.css';
@import '@astryxdesign/core/astryx.css';`}
        />
        <Snippet
          code={`import '@astryxdesign/theme-neutral/theme.css';
import '@astryxdesign/theme-neutral/fonts.css';
import {Theme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral/built';
import {Button} from '@astryxdesign/core/Button';

export default function App() {
  return (
    <Theme theme={neutralTheme}>
      <Button label="Olá, Astryx" />
    </Theme>
  );
}`}
        />
        <Points
          items={[
            'Cada componente tem o seu caminho de importação (@astryxdesign/core/Button): o pacote final fica menor.',
            'Os estilos entram em camadas CSS (reset e astryx-base). CSS sem camada vence os dois: se o projeto já tem estilos globais ou Tailwind, declare a ordem das camadas.',
          ]}
        />
      </Section>

      <Section title="Navegadores">
        <Table
          head={['Nível', 'Versões', 'O que funciona']}
          rows={[
            ['1 — completo', 'Chrome e Edge 125, Safari 26, Firefox 147', 'Tudo, inclusive o posicionamento por âncora do CSS'],
            ['2 — funcional', 'Chrome e Edge 114, Safari 17, Firefox 125', 'Tudo abre e fecha; menus e dicas podem não ficar junto do gatilho'],
            ['3 — melhor esforço', 'Anteriores', 'Não quebra, mas cores e posições podem falhar'],
          ]}
        />
      </Section>

      <Section title="Atualizar">
        <p>Atualize todos os pacotes @astryxdesign juntos, para a mesma versão: cada tema aponta para uma versão exata do núcleo. A CLI tem um comando de migração.</p>
        <Snippet code={`npm install @astryxdesign/core@latest @astryxdesign/theme-neutral@latest @astryxdesign/cli@latest
npx astryx upgrade --from <versão anterior> --apply`} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/getting-started' }

export default page
