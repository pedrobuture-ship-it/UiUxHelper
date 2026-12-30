import { useState } from 'react'
import { Points, Section, Segmented, Snippet } from '../../page'
import type { PageDoc } from '../../types'

const platforms = {
  React: {
    needs: ['Node.js e um gerenciador de pacotes, como npm ou yarn.', 'É escrito em React e TypeScript; os estilos usam Griffel (CSS-in-JS).'],
    steps: [
      ['Instalar', 'npm install @fluentui/react-components'],
      [
        'Envolver o app no FluentProvider',
        `import { Button, FluentProvider, webLightTheme } from '@fluentui/react-components'

export function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <Button appearance="primary">Olá, Fluent</Button>
    </FluentProvider>
  )
}`,
      ],
    ],
    repo: 'microsoft/fluentui',
  },
  'Web Components': {
    needs: ['Construído com FAST Element e TypeScript. Há opção por CDN; sem ela, Node.js com npm, yarn ou pnpm.'],
    steps: [
      ['Instalar', 'npm i @fluentui/web-components'],
      [
        'Aplicar o tema (os tokens viram variáveis CSS)',
        `import { setTheme } from '@fluentui/web-components'
import { webLightTheme } from '@fluentui/tokens'

setTheme(webLightTheme)`,
      ],
    ],
    repo: 'microsoft/fluentui',
  },
  iOS: {
    needs: ['iOS 14 ou macOS 10.15, ou mais novos.', 'Xcode 14.1 e Swift 5.7.1, ou mais novos. Funciona também com Objective-C.'],
    steps: [
      ['CocoaPods (no Podfile, trocando X.X.X pela versão)', "pod 'MicrosoftFluentUI', '~> X.X.X'"],
      ['Swift Package Manager (adicione o repositório)', 'https://github.com/microsoft/fluentui-apple.git'],
      ['Importar', 'import FluentUI'],
    ],
    repo: 'microsoft/fluentui-apple',
  },
  Android: {
    needs: ['Android API 21 ou mais nova, compileSdk 33 e Kotlin 1.8.21.', 'O repositório mavenCentral() no projeto.'],
    steps: [
      ['Gradle (trocando $version pela mais recente)', "implementation 'com.microsoft.fluentui:FluentUIAndroid:$version'"],
      ['Ou só um módulo', "implementation 'com.microsoft.fluentui:fluentui_drawer:$version'"],
      ['Importar', 'import com.microsoft.fluentui'],
    ],
    repo: 'microsoft/fluentui-android',
  },
}

function Page() {
  const [platform, setPlatform] = useState<keyof typeof platforms>('React')
  const chosen = platforms[platform]

  return (
    <>
      <p>Escolha a plataforma. Todos os componentes deste site usam a versão React (v9).</p>
      <Segmented label="Plataforma" value={platform} options={Object.keys(platforms) as (keyof typeof platforms)[]} onChange={setPlatform} />

      <Section title="Requisitos">
        <Points items={chosen.needs} />
      </Section>

      {chosen.steps.map(([title, code]) => (
        <Section key={`${platform}-${title}`} title={title}>
          <Snippet code={code} />
        </Section>
      ))}

      <Section title="Onde perguntar">
        <p>
          <a href={`https://github.com/${chosen.repo}`} target="_blank" rel="noreferrer">
            github.com/{chosen.repo} ↗
          </a>
        </p>
        <p>
          Para Windows, o caminho é o{' '}
          <a href="https://learn.microsoft.com/windows/apps/winui/winui3/" target="_blank" rel="noreferrer">
            WinUI 3 ↗
          </a>
          .
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/get-started/develop' }
export default page
