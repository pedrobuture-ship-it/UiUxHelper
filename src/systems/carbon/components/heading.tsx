import { Heading, Section } from '@carbon/react'
import type { ComponentProps } from 'react'
import { line, propTable } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type SectionProps = ComponentProps<typeof Section>

const Nested = ({ depth, title }: { depth: number; title: string }) => (
  <Section level={1}>
    <Heading>{title}</Heading>
    {depth > 1 && (
      <Section>
        <Heading>Seção dentro de {title}</Heading>
        {depth > 2 && (
          <Section>
            <Heading>Subseção</Heading>
          </Section>
        )}
      </Section>
    )}
  </Section>
)

const toLines = (v: Values) => {
  const d = Number(v.depth)
  const out = [line('<Section>'), line(`  <Heading>${String(v.title).replace(/[<>{}]/g, '')}</Heading>`, 'title')]
  if (d > 1) out.push(line('  <Section>', 'depth'), line('    <Heading>Seção</Heading>', 'depth'))
  if (d > 2) out.push(line('    <Section>', 'depth'), line('      <Heading>Subseção</Heading>', 'depth'), line('    </Section>', 'depth'))
  if (d > 1) out.push(line('  </Section>', 'depth'))
  out.push(line('</Section>'))
  return out
}

const doc: ComponentDoc = {
  controls: [txt('title', 'Título', 'Relatório anual', { prop: false }), choice('depth', 'Níveis', '3', ['1', '2', '3'], { prop: false, hint: 'Inspecione: cada Section desce um nível (h1, h2, h3).' })],
  Preview: ({ values }) => <div className="stack"><Nested depth={Number(values.depth)} title={String(values.title)} /></div>,
  Usage: () => (
    <Usage
      intro="Heading escolhe sozinho entre h1 e h6 conforme quantas Sections existem em volta. Assim um bloco pode ser movido sem quebrar a hierarquia."
      tips={['Não pule níveis.', 'Use classes de tipo para mudar o tamanho, não o nível.']}
    />
  ),
  code: (v) => example({ imports: ['Heading', 'Section'], body: toLines(v) }),
  props: propTable<SectionProps>()([
    { name: 'level', type: '1–6', default: 'o nível de fora + 1', description: 'Força o nível inicial da Section.' },
    { name: 'as', type: 'ElementType', default: "'section'", description: 'Elemento renderizado.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Heading e conteúdo.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe CSS.' },
  ]),
}
export default doc
