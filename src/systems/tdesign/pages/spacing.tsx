import { Copy, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { resolve, themes } from '../tokens'

const sizes = Array.from({ length: 16 }, (_, i) => `--td-size-${i + 1}`)
const steps = ['xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl']

function Page({ dark }: { dark: boolean }) {
  const tokens = themes(dark)
  const px = (name: string) => resolve(tokens, name)

  return (
    <>
      <p>
        O guia de layout usa uma base de <b>8px</b>: os espaços são múltiplos de 8, com 4 e 12 para os ajustes finos.
      </p>

      <Section title="Escala de medidas">
        <p>Clique para copiar a variável.</p>
        <div className="stack" style={{ gap: 2 }}>
          {sizes.map((name) => (
            <Copy key={name} text={`var(${name})`} className="bar">
              <code>{name.replace('--td-', '')}</code>
              <code>{px(name)}</code>
              <span style={{ width: px(name) }} />
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Medidas de componente">
        <p>Os controles usam nomes por tamanho, que apontam para a escala acima.</p>
        <Table
          head={['Tamanho', 'comp-size (altura)', 'comp-paddingLR', 'comp-paddingTB', 'comp-margin']}
          rows={steps.map((s) => [
            <b>{s}</b>,
            px(`--td-comp-size-${s}`),
            px(`--td-comp-paddingLR-${s}`),
            px(`--td-comp-paddingTB-${s}`),
            px(`--td-comp-margin-${s}`),
          ])}
        />
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'Dentro de um controle, use os tokens comp-padding; entre controles, os comp-margin.',
            'Coisas relacionadas ficam mais perto; grupos diferentes, mais longe.',
            'Para flutuantes (menus e balões), há a família --td-pop-padding.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/layout' }

export default page
