import { Button, Input, Tag } from 'tdesign-react'
import { Cards, Points, Section, Snippet } from '../../page'
import type { PageDoc } from '../../types'
import { themeMode } from '../context'

const code = `// escuro
document.documentElement.setAttribute('theme-mode', 'dark')

// acompanhar o sistema
const media = matchMedia('(prefers-color-scheme: dark)')
const apply = () => document.documentElement.setAttribute('theme-mode', media.matches ? 'dark' : 'light')
media.addEventListener('change', apply)
apply()`

function Sample({ dark }: { dark: boolean }) {
  return (
    <div className="tdf td-sample" {...themeMode(dark)}>
      <strong>{dark ? 'Escuro' : 'Claro'}</strong>
      <Input placeholder="Nome do projeto" />
      <div className="row">
        <Button theme="primary">Salvar</Button>
        <Button variant="outline">Cancelar</Button>
        <Tag theme="success" variant="light">
          Ativo
        </Tag>
      </div>
      <span style={{ color: 'var(--td-text-color-secondary)' }}>Texto de apoio</span>
    </div>
  )
}

function Page() {
  return (
    <>
      <p>
        O tema escuro não é o claro invertido: as paletas são recalculadas para manter a hierarquia e o contraste. Os dois
        vêm no mesmo CSS.
      </p>

      <Section title="Lado a lado">
        <div className="cards">
          <Sample dark={false} />
          <Sample dark />
        </div>
      </Section>

      <Section title="Princípios">
        <Cards
          items={[
            { title: 'Conteúdo primeiro', text: 'O texto precisa ser fácil de ler, sem enfeite sobrando.' },
            { title: 'Conforto', text: 'Evitar cores muito saturadas, que parecem vibrar sobre fundo escuro.' },
            { title: 'Mesma hierarquia', text: 'O que é mais importante no claro continua sendo no escuro.' },
            { title: 'Contraste', text: 'Texto com 4,5:1 ou mais, como pede o WCAG 2.0.' },
          ]}
        />
      </Section>

      <Section title="Ligar">
        <p>
          A documentação mostra o atributo <code>theme-mode</code> ou a classe <code>dark</code> no <code>html</code>.
        </p>
        <Snippet code={code} />
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'Use os tokens semânticos; cor fixa no CSS não troca com o tema.',
            'Confira imagens, gráficos e marcas-d’água, que não mudam sozinhos.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/dark' }

export default page
