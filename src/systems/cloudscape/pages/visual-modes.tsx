import Button from '@cloudscape-design/components/button'
import Container from '@cloudscape-design/components/container'
import Header from '@cloudscape-design/components/header'
import SpaceBetween from '@cloudscape-design/components/space-between'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import { Cards, Points, Section, Snippet } from '../../page'
import type { PageDoc } from '../../types'
import { token } from '../tokens'

const code = `import { applyMode, Mode } from '@cloudscape-design/global-styles'

applyMode(Mode.Dark)`

function Sample({ mode }: { mode: 'light' | 'dark' }) {
  return (
    <div className={mode === 'dark' ? 'awsui-dark-mode' : 'cs-light'} style={{ background: token('color-background-layout-main', mode), padding: 12, borderRadius: 8, flex: '1 1 220px', minWidth: 0 }}>
      <Container header={<Header variant="h3">{mode === 'dark' ? 'Escuro' : 'Claro'}</Header>}>
        <SpaceBetween size="s">
          <StatusIndicator>Fila ativa</StatusIndicator>
          <SpaceBetween direction="horizontal" size="xs">
            <Button>Editar</Button>
            <Button variant="primary">Criar</Button>
          </SpaceBetween>
        </SpaceBetween>
      </Container>
    </div>
  )
}

function Page() {
  return (
    <>
      <p>
        Os modos adaptam a interface às condições de luz e ao gosto de quem usa. Há <b>claro</b>, o padrão, e <b>escuro</b>.
      </p>

      <Section title="Lado a lado">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Sample mode="light" />
          <Sample mode="dark" />
        </div>
      </Section>

      <Section title="Quando cada um ajuda">
        <Cards
          items={[
            { title: 'Claro', text: 'Ambientes bem iluminados, muito texto e vários blocos para percorrer de uma vez.' },
            { title: 'Escuro', text: 'Pouca luz e longas horas de tela, com foco em tarefas interativas.' },
          ]}
        />
      </Section>

      <Section title="Como ligar">
        <Snippet code={code} />
        <Points
          items={[
            'Construa primeiro o claro, depois o escuro.',
            'Use tokens no CSS próprio e confira imagens nos dois modos.',
            'Deixe a pessoa escolher.',
            'Não misture componentes de modos diferentes na mesma aplicação (a comparação acima é só ilustração).',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/visual-modes/' }

export default page
