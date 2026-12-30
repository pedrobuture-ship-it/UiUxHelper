import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const install = `npm install @react-spectrum/s2
npm install unplugin-parcel-macros --dev`

const vite = `// vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import macros from 'unplugin-parcel-macros'

export default defineConfig({
  plugins: [
    macros.vite(), // precisa ser o primeiro
    react(),
  ],
})`

const app = `import { Button, Provider } from '@react-spectrum/s2'
import { useNavigate } from 'react-router'

export function App() {
  const navigate = useNavigate()
  return (
    <Provider background="base" locale="pt-BR" router={{ navigate }}>
      <Button variant="accent">Salvar</Button>
    </Provider>
  )
}`

const styles = `import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { Button } from '@react-spectrum/s2'

<div className={style({ display: 'flex', gap: 8, padding: 16, backgroundColor: 'layer-1' })}>
  <Button styles={style({ marginStart: 'auto' })}>Editar</Button>
</div>`

function Page() {
  return (
    <>
      <p>
        O React Spectrum 2 é o pacote <code>@react-spectrum/s2</code>, sob licença Apache-2.0. Os componentes de IA vêm à parte, em <code>@react-spectrum/ai</code>,
        ainda na versão 0.x.
      </p>

      <Section title="Instalar">
        <Snippet code={install} />
      </Section>

      <Section title="Ligar as macros (Vite)">
        <p>
          Os estilos são gerados na compilação pela macro <code>style()</code>. Sem o plugin, o projeto não monta.
        </p>
        <Snippet code={vite} />
      </Section>

      <Section title="Um Provider na raiz">
        <p>Ele define idioma, fundo, tema e a navegação dos links.</p>
        <Snippet code={app} />
      </Section>

      <Section title="Estilizar">
        <p>
          A propriedade <code>styles</code> dos componentes aceita posição, margem e tamanho; cores e espaçamento interno não podem ser trocados.
        </p>
        <Snippet code={styles} />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'A documentação desaconselha CSS de reinício global. Se não der para remover, coloque-o numa camada declarada antes das camadas da biblioteca.',
            'O CSS do pacote aponta para a Adobe Clean nos servidores da Adobe, fonte que não é livre. Fora da Adobe, desligue esse carregamento e defina outra fonte.',
            'O texto de um argumento da macro precisa ser fixo: o valor é lido na compilação, não na tela.',
            'Há um plugin (@react-aria/optimize-locales-plugin) para levar no pacote só os idiomas que você usa.',
          ]}
        />
      </Section>

      <Section title="Pacotes úteis">
        <Table
          head={['Pacote', 'Para quê']}
          rows={[
            [<code>@react-spectrum/s2</code>, 'Componentes, ícones e ilustrações'],
            [<code>@react-spectrum/ai</code>, 'Conversa com IA'],
            [<code>@adobe/spectrum-tokens</code>, 'Os valores do design system em JSON'],
            [<code>react-aria-components</code>, 'Base sem estilo, para o que o Spectrum não tiver'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://react-spectrum.adobe.com/getting-started' }

export default page
