import { applyTheme, type Theme } from '@cloudscape-design/components/theming'
import Button from '@cloudscape-design/components/button'
import Container from '@cloudscape-design/components/container'
import FormField from '@cloudscape-design/components/form-field'
import Header from '@cloudscape-design/components/header'
import Input from '@cloudscape-design/components/input'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useEffect, useId, useState } from 'react'
import { Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const violet = { light: '#6b2fbf', dark: '#c4a1f5' }
const violetHover = { light: '#4d1f91', dark: '#d8c1fa' }

const themes: Record<string, Theme> = {
  Padrão: { tokens: {} },
  Violeta: {
    tokens: {
      colorBackgroundButtonPrimaryDefault: violet,
      colorBackgroundButtonPrimaryHover: violetHover,
      colorBackgroundButtonPrimaryActive: violetHover,
      colorTextAccent: violet,
      colorBorderButtonNormalDefault: violet,
      colorTextButtonNormalDefault: violet,
      colorBorderItemFocused: violet,
    },
  },
  'Cantos retos': { tokens: { borderRadiusButton: '2px', borderRadiusContainer: '2px', borderRadiusInput: '2px' } },
  Serifada: { tokens: { fontFamilyBase: 'Georgia, serif' } },
}

const code = `import { applyTheme } from '@cloudscape-design/components/theming'

const { reset } = applyTheme({
  theme: {
    tokens: {
      colorBackgroundButtonPrimaryDefault: { light: '#6b2fbf', dark: '#c4a1f5' },
      borderRadiusButton: '2px',
    },
  },
})`

function Page({ dark }: { dark: boolean }) {
  const [name, setName] = useState('Violeta')
  // O tema vale só dentro do bloco de demonstração, e é desfeito ao trocar de opção ou fechar a página.
  const scope = `cs-theme-${useId().replace(/\W/g, '')}`
  useEffect(() => applyTheme({ theme: themes[name], selector: `.${scope}` }).reset, [name, scope])

  return (
    <>
      <p>
        Um tema troca valores de <b>tokens marcados como temáveis</b>: cores, tipografia e cantos. Vale para o produto
        inteiro, não para uma instância isolada de um componente.
      </p>

      <Section title="Experimente">
        <Segmented label="Tema" value={name} options={Object.keys(themes)} onChange={setName} />
        {/* O tema gerado só usa os valores escuros com as duas classes no mesmo elemento. */}
        <div className={`demo ${scope}${dark ? ' awsui-dark-mode' : ''}`}>
          <Container header={<Header variant="h3">Nova fila</Header>}>
            <SpaceBetween size="s">
              <FormField label="Nome">
                <Input value="pedidos" onChange={() => {}} />
              </FormField>
              <SpaceBetween direction="horizontal" size="xs">
                <Button>Cancelar</Button>
                <Button variant="primary">Criar fila</Button>
              </SpaceBetween>
            </SpaceBetween>
          </Container>
        </div>
      </Section>

      <Section title="Duas formas de aplicar">
        <Table
          head={['Forma', 'Como funciona']}
          rows={[
            ['Na compilação', 'Gera um pacote dos componentes já com o seu tema.'],
            ['Em execução', 'Aplica o tema no navegador, por cima dos componentes padrão.'],
          ]}
        />
        <Snippet code={code} />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Só mude o tema quando o produto precisar.',
            'Para cada cor clara, dê também a escura.',
            'Refaça a conferência de contraste depois de trocar cores.',
            'Contextos visuais com valores próprios precisam de ajuste próprio.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/theming/' }

export default page
