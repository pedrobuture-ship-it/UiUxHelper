import { Button, Card, CardBody, CardTitle, Flex, Label, MenuToggle, Tab, Tabs, TabTitleText, TextInput } from '@patternfly/react-core'
import { useState } from 'react'
import { Cards, Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { themeClass } from '../context'

function Page({ dark }: { dark: boolean }) {
  const [felt, setFelt] = useState(false)
  const [contrast, setContrast] = useState<'padrão' | 'alto' | 'vidro'>('padrão')
  const classes = [felt && 'pf-v6-theme-felt', contrast === 'alto' && 'pf-v6-theme-high-contrast', contrast === 'vidro' && 'pf-v6-theme-glass'].filter(Boolean)

  return (
    <>
      <p>
        O tema é feito em três eixos independentes: o <b>tema</b> (a identidade), o <b>esquema de cor</b> (claro ou
        escuro) e o <b>modo de contraste</b>. Todos são classes que trocam o valor dos tokens.
      </p>

      <Section title="Experimentar">
        <div className="options">
          <fieldset className="control">
            <legend>Tema</legend>
            <div className="chips">
              <button type="button" aria-pressed={!felt} onClick={() => setFelt(false)}>Default</button>
              <button type="button" aria-pressed={felt} onClick={() => setFelt(true)}>Project Felt</button>
            </div>
          </fieldset>
          <fieldset className="control">
            <legend>Contraste</legend>
            <div className="chips">
              {(['padrão', 'alto', 'vidro'] as const).map((c) => (
                <button key={c} type="button" aria-pressed={contrast === c} onClick={() => setContrast(c)}>{c}</button>
              ))}
            </div>
          </fieldset>
        </div>
        <p>O claro e o escuro seguem o botão “Tema escuro” desta janela.</p>
        <div className={[themeClass(dark), 'ptf-theme-demo', ...classes].join(' ')}>
          <Card isGlass={contrast === 'vidro'}>
            <CardTitle>Cluster de produção</CardTitle>
            <CardBody>
              <Flex direction={{ default: 'column' }} gap={{ default: 'gapMd' }}>
                <Tabs activeKey={0} aria-label="Seções do cluster">
                  <Tab eventKey={0} title={<TabTitleText>Geral</TabTitleText>} />
                  <Tab eventKey={1} title={<TabTitleText>Rede</TabTitleText>} />
                </Tabs>
                <TextInput aria-label="Nome do projeto" defaultValue="loja-online" />
                <Flex gap={{ default: 'gapSm' }}>
                  <Button>Salvar</Button>
                  <Button variant="secondary">Cancelar</Button>
                  <MenuToggle>Região</MenuToggle>
                  <Label status="success">Saudável</Label>
                </Flex>
              </Flex>
            </CardBody>
          </Card>
        </div>
      </Section>

      <Section title="As classes">
        <p>
          Numa aplicação, elas vão na tag <code>html</code>:
        </p>
        <Table
          head={['Classe', 'O que faz']}
          rows={[
            [<code>pf-v6-theme-dark</code>, 'Esquema escuro.'],
            [<code>pf-v6-theme-felt</code>, 'Tema Project Felt, para produtos Red Hat: vermelho nas marcas de destaque e controles em pílula.'],
            [<code>pf-v6-theme-high-contrast</code>, 'Alto contraste: texto a 7:1, elementos não textuais a 4,5:1, bordas no lugar de sombras.'],
            [<code>pf-v6-theme-glass</code>, 'Vidro: transparência, desfoque e profundidade sobre uma imagem de fundo aprovada.'],
          ]}
        />
        <Snippet code={`// Seguir a preferência do sistema
const escuro = window.matchMedia('(prefers-color-scheme: dark)')
document.documentElement.classList.toggle('pf-v6-theme-dark', escuro.matches)`} />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Alto contraste e vidro não podem ficar ligados juntos: o PatternFly não impede sozinho.',
            'As preferências do sistema para contraste e transparência vêm antes do tema escolhido.',
            'Gráficos e imagens precisam de cuidado próprio no tema escuro.',
            'Ofereça um botão para ligar o alto contraste, além de detectar a preferência.',
          ]}
        />
      </Section>

      <Section title="Temas próprios">
        <Cards
          items={[
            { title: 'Ajuste pontual', text: 'Um botão, um espaço ou um tamanho que precisa fugir de propósito.' },
            { title: 'Ajuste geral', text: 'Trocar valores de tokens para mudar a identidade do produto inteiro.' },
          ]}
        />
      </Section>

      <Section title="Neste site">
        <p>
          O CSS oficial é global; aqui cada regra vale só dentro do quadro, e as classes de tema vão no quadro em vez do{' '}
          <code>html</code>. As imagens de fundo do vidro e do Felt ficaram de fora.
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/theming' }

export default page
