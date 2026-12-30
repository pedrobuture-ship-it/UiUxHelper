import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { resolve } from '../tokens'

const roles = ['display-1', 'display-2', 'display-3', 'heading-1', 'heading-2', 'heading-3', 'heading-4', 'heading-5', 'heading-6', 'large', 'body', 'label', 'code', 'supporting']
const px = (rem: string) => `${Math.round(parseFloat(rem) * 16)}px`

function Page() {
  const [sample, setSample] = useState<'frase' | 'números'>('frase')
  const text = sample === 'frase' ? 'Relatório de pedidos da semana' : '1.234.567,89 · 10/07/2026'

  return (
    <>
      <p>
        A escala é geométrica: tamanho base vezes uma razão elevada ao passo. O padrão é 14px com razão 1,2; o tema muda os
        dois e toda a rampa se recalcula, com entrelinhas presas a uma grade de 4px.
      </p>

      <Section title="Escala do tema Neutral">
        <Segmented label="Amostra" value={sample} options={['frase', 'números']} onChange={setSample} />
        <Table
          head={['Papel', 'Tamanho', 'Peso', 'Entrelinha', 'Amostra']}
          rows={roles.map((r) => [
            <code>{r}</code>,
            px(resolve(`--text-${r}-size`)),
            resolve(`--text-${r}-weight`),
            resolve(`--text-${r}-leading`),
            <span style={{ fontSize: `var(--text-${r}-size)`, fontWeight: `var(--text-${r}-weight)` as never, fontFamily: r === 'code' ? 'var(--font-family-code)' : /^(heading|display)/.test(r) ? 'var(--font-family-heading)' : 'var(--font-family-body)', whiteSpace: 'nowrap' }}>{text}</span>,
          ])}
        />
      </Section>

      <Section title="Heading e Text">
        <Heading level={3}>Título pelo componente Heading</Heading>
        <Text type="body" as="p">
          Texto corrido com o Text, sem nenhuma propriedade: já vem no tamanho e na cor certos.
        </Text>
        <Text type="supporting" as="p">
          Texto de apoio, para horários, ajuda e metadados.
        </Text>
      </Section>

      <Section title="Famílias">
        <Table
          head={['Papel', 'No Neutral']}
          rows={[
            ['Corpo e títulos', resolve('--font-family-body').split(',')[0]],
            ['Código', 'fonte monoespaçada do sistema'],
          ]}
        />
        <p>O Astryx não baixa fontes sozinho: os temas trazem um fonts.css; num tema próprio, carregar a fonte é tarefa da aplicação.</p>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Heading para a estrutura do documento, Text para o resto.',
            'Não pule níveis de título; accessibilityLevel separa aparência de estrutura.',
            'Tamanhos display são para destaques e números grandes, não para seções comuns.',
            'Para rebaixar um texto, use a cor secundária antes de diminuir o tamanho.',
            'Não fixe font-size nem line-height à mão: ajuste base e razão no tema.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/typography' }

export default page
