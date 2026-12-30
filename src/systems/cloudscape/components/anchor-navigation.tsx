import { useId, useState } from 'react'
import AnchorNavigation, { type AnchorNavigationProps } from '@cloudscape-design/components/anchor-navigation'
import Box from '@cloudscape-design/components/box'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on, useStateImport } from '../kit'

const sections = ['Visão geral', 'Capacidade', 'Alarmes']

function Demo({ values }: { values: Values }) {
  const id = useId()
  const [active, setActive] = useState(`#${id}0`)
  const anchors: AnchorNavigationProps.Anchor[] = sections.flatMap((text, i) => [
    { text, href: `#${id}${i}`, level: 1, info: values.info && i === 2 ? 'Novo' : undefined },
    ...(values.nested && i === 1 ? [{ text: 'Limites', href: `#${id}limites`, level: 2 }] : []),
  ])
  return (
    <NoNavigation className="cs-field">
      <AnchorNavigation
        anchors={anchors}
        activeHref={active}
        onFollow={({ detail }) => {
          setActive(detail.href)
          document.getElementById(detail.href.slice(1))?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
        }}
        ariaLabelledby={`${id}titulo`}
      />
      <Box variant="h4">
        <span id={`${id}titulo`}>Nesta página</span>
      </Box>
      {values.content ? sections.map((text, i) => (
        <div key={text} id={`${id}${i}`} style={{ padding: '24px 0' }}>
          <Box variant="h3">{text}</Box>
          <Box>Conteúdo da seção.</Box>
        </div>
      )) : null}
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('nested', 'Subnível', true, { prop: 'anchors' }),
    bool('info', 'Marca de novidade', false, { prop: 'anchors' }),
    bool('content', 'Mostrar as seções', true, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um <b>índice da página</b>, com links para os títulos. Ajuda em páginas longas; fica visível ou a um clique.
        </>
      }
      sections={[
        {
          title: 'Textos iguais aos títulos',
          good: { caption: 'O link repete o título da seção.', node: <NoNavigation><AnchorNavigation anchors={[{ text: 'Capacidade', href: '#a', level: 1 }, { text: 'Alarmes', href: '#b', level: 1 }]} /></NoNavigation> },
          bad: { caption: 'Textos diferentes dos títulos desorientam.', node: <NoNavigation><AnchorNavigation anchors={[{ text: 'Mais sobre tamanho', href: '#c', level: 1 }, { text: 'Outras coisas', href: '#d', level: 1 }]} /></NoNavigation> },
        },
      ]}
      tips={['No máximo três níveis.', 'Acompanhe de um título, como "Nesta página".']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AnchorNavigation'],
      extraImports: [useStateImport],
      setup: ["const [active, setActive] = useState('#visao')", ''],
      body: [
        '<AnchorNavigation',
        '  activeHref={active}',
        '  onFollow={({ detail }) => setActive(detail.href)}',
        '  anchors={[',
        "    { text: 'Visão geral', href: '#visao', level: 1 },",
        "    { text: 'Capacidade', href: '#capacidade', level: 1 },",
        on('nested', v.nested, "    { text: 'Limites', href: '#limites', level: 2 },"),
        line(`    { text: 'Alarmes', href: '#alarmes', level: 1${v.info ? ", info: 'Novo'" : ''} },`, v.info ? 'info' : undefined),
        '  ]}',
        '/>',
      ],
    }),
  props: propTable<AnchorNavigationProps>()([
    { name: 'anchors', type: 'Array<{ text; href; level; info }>', default: '—', description: 'Os links, com o nível de cada um.' },
    { name: 'activeHref', type: 'string', default: '—', description: 'Seção atual; sem valor, acompanha a rolagem.' },
    { name: 'onFollow', type: '({ detail }) => void', default: '—', description: 'Clique num link.' },
    { name: 'onActiveHrefChange', type: '({ detail }) => void', default: '—', description: 'A rolagem mudou de seção.' },
    { name: 'scrollSpyOffset', type: 'number', default: '0', description: 'Desconto de cabeçalhos fixos.' },
  ]),
}

export default doc
