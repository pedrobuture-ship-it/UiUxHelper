import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const kits = [
  ['Web', 'https://aka.ms/Fluent2Toolkits/Web/Figma'],
  ['iOS', 'https://aka.ms/Fluent2Toolkits/iOS/Figma'],
  ['Android', 'https://aka.ms/Fluent2Toolkits/Android/Figma'],
] as const

function Page() {
  return (
    <>
      <p>Os kits de interface do Fluent 2 são feitos no Figma e correspondem às bibliotecas de código.</p>

      <Section title="Kits">
        <ul>
          {kits.map(([name, url]) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noreferrer">
                Fluent 2 para {name} ↗
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Como os arquivos se organizam">
        <Table
          head={['Camada', 'O que tem']}
          rows={[
            ['Linguagem de design', 'A fonte da verdade: tokens de cor, traço, canto, espaço e tamanho.'],
            ['Kits principais', 'Blocos alinhados ao código, para web, iOS e Android.'],
            ['Kits do Copilot', 'Componentes e padrões de IA nas três plataformas.'],
            ['Labs', 'Kits experimentais, mantidos por parceiros.'],
          ]}
        />
      </Section>

      <Section title="Para começar">
        <ol>
          <li>No Figma, abra o painel Assets e a janela Libraries.</li>
          <li>Ative os kits do Fluent 2. Para tê-los em todo arquivo novo, marque a ativação automática nas configurações da conta.</li>
          <li>Se quiser, ative também Fluent Iconography e Fluent Emoji, na página da Microsoft na comunidade do Figma.</li>
          <li>Arraste componentes do painel Assets.</li>
        </ol>
      </Section>

      <Section title="Ao desenhar">
        <Points
          items={[
            'Os componentes ficam à mão: em geral, no máximo dois níveis de aninhamento.',
            'Variantes e propriedades dão flexibilidade e correspondem às props do código.',
            'As variáveis do Figma permitem alternar modo, tema e marca.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/get-started/design' }
export default page
