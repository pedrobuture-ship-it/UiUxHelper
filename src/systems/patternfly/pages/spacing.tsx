import { useState } from 'react'
import { Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'
import { Tokens } from '../tokens'

const steps = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const

function Page({ dark }: { dark: boolean }) {
  const [gap, setGap] = useState<(typeof steps)[number]>('md')
  const bar = (css: string) => <span style={{ display: 'block', width: css, height: 12, background: 'var(--colorBrandBackground)' }} />

  return (
    <>
      <p>
        <b>Spacers</b> são os espaços fixos entre elementos. Os componentes já vêm com eles; nas suas composições, use os
        tokens.
      </p>

      <Section title="Escala">
        <Tokens dark={dark} sample={bar} rows={steps.map((s) => [`global--spacer--${s}`, s])} />
      </Section>

      <Section title="Experimentar">
        <Segmented label="Espaço entre os blocos" value={gap} options={[...steps]} onChange={setGap} />
        <div className="demo" style={{ display: 'flex', flexWrap: 'wrap', gap: `var(--pf-t--global--spacer--${gap})` }}>
          {['Projeto', 'Ambiente', 'Região', 'Plano'].map((t) => (
            <span key={t} className="ptf-block">{t}</span>
          ))}
        </div>
      </Section>

      <Section title="Quando há um token específico, use-o">
        <Tokens
          dark={dark}
          sample={bar}
          rows={[
            ['global--spacer--gap--action-to-action--default', 'Entre botões.'],
            ['global--spacer--gap--control-to-control--default', 'Entre controles.'],
            ['global--spacer--gap--text-to-element--default', 'Entre texto e elemento.'],
            ['global--spacer--gap--group-to-group--vertical--default', 'Entre grupos, na vertical.'],
            ['global--spacer--control--horizontal--default', 'Respiro lateral de um controle.'],
            ['global--spacer--control--vertical--default', 'Respiro vertical de um controle.'],
            ['global--spacer--gutter--default', 'Calha dos leiautes.'],
          ]}
        />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Botões, campos e ícones já têm respiro próprio: ele soma ao espaço que você põe.',
            'Em texto, considere a altura da linha: entre título e parágrafo cabe mais espaço (16px) que entre itens de lista (8px).',
            'As medidas são em rem: se a raiz mudar de 16px, os valores em pixel mudam junto.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/spacers' }

export default page
