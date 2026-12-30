import { Button, Content, Flex, FlexItem, Hero, Title, type HeroProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, txt } from '../../controls'
import { landscape } from '../../media'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <div className="ptf-full">
      <Hero
        key={JSON.stringify(values)}
        backgroundSrcLight={values.image ? landscape : undefined}
        backgroundSrcDark={values.image ? landscape : undefined}
        gradientLight={values.gradient ? { stop1: '#ffffff', stop2: '#f2f0fc', stop3: '#d0c5f4' } : undefined}
        gradientDark={values.gradient ? { stop1: '#151515', stop2: '#21134d', stop3: '#3d2785' } : undefined}
        bodyMaxWidth="32rem"
      >
        <Flex direction={{ default: 'column' }} gap={{ default: 'gapMd' }}>
          <Title headingLevel="h2" size="2xl">
            {String(values.title)}
          </Title>
          <Content component="p">{String(values.text)}</Content>
          <Flex gap={{ default: 'gapSm' }}>
            <FlexItem>
              <Button size="lg">Começar</Button>
            </FlexItem>
            {!!values.secondary && (
              <FlexItem>
                <Button size="lg" variant="link">
                  Ver documentação
                </Button>
              </FlexItem>
            )}
          </Flex>
        </Flex>
      </Hero>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Chamada', 'Implante sem susto'),
    txt('text', 'Apoio', 'Publique a cada alteração, com volta automática se algo falhar.'),
    bool('secondary', 'Segunda ação', true),
    bool('gradient', 'Degradê', true, { prop: 'gradientLight' }),
    bool('image', 'Imagem de fundo', false, { prop: 'backgroundSrcLight' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O bloco de abertura de uma página inicial: <b>uma chamada, uma frase de apoio e a ação principal</b>.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'Chamada curta e direta.', node: <Demo values={{ title: 'Implante sem susto', text: 'Volta automática se algo falhar.', gradient: true }} /> },
          bad: { caption: 'Um parágrafo como título perde a função.', node: <Demo values={{ title: 'Nossa plataforma oferece uma solução completa e integrada para implantações', text: 'Leia mais.' }} /> },
        },
      ]}
      tips={['No topo da página inicial, com a chamada como h1.', 'O fundo é decorativo: não pode competir com o texto.', 'Pelo menos uma ação principal, em tamanho grande.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Hero', 'Title', 'Content', 'Button'],
      body: lines(
        ['<Hero', 'gradient'],
        !!v.image && ['  backgroundSrcLight="/fundo-claro.svg"', 'image'],
        !!v.image && '  backgroundSrcDark="/fundo-escuro.svg"',
        !!v.gradient && ["  gradientLight={{ stop1: '#ffffff', stop2: '#f2f0fc', stop3: '#d0c5f4' }}", 'gradient'],
        !!v.gradient && "  gradientDark={{ stop1: '#151515', stop2: '#21134d', stop3: '#3d2785' }}",
        '  bodyMaxWidth="32rem"',
        '>',
        [`  <Title headingLevel="h1" size="2xl">{${JSON.stringify(String(v.title))}}</Title>`, 'title'],
        [`  <Content component="p">{${JSON.stringify(String(v.text))}}</Content>`, 'text'],
        '  <Button size="lg">Começar</Button>',
        !!v.secondary && ['  <Button size="lg" variant="link">Ver documentação</Button>', 'secondary'],
        '</Hero>',
      ),
    }),
  props: propTable<HeroProps>()([
    { name: 'backgroundSrcLight', type: 'string', default: '—', description: 'Imagem no tema claro.' },
    { name: 'backgroundSrcDark', type: 'string', default: '—', description: 'Imagem no tema escuro.' },
    { name: 'gradientLight', type: '{ stop1?, stop2?, stop3? }', default: '—', description: 'Degradê no tema claro.' },
    { name: 'gradientDark', type: '{ stop1?, stop2?, stop3? }', default: '—', description: 'Degradê no tema escuro.' },
    { name: 'bodyWidth', type: 'string', default: '—', description: 'Largura do conteúdo.' },
    { name: 'bodyMaxWidth', type: 'string', default: '—', description: 'Largura máxima do conteúdo.' },
    { name: 'isGlass', type: 'boolean', default: 'false', description: 'Efeito de vidro.' },
  ]),
}

export default doc
