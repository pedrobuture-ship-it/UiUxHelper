import { CheckboxGroup, Checkbox, Tag } from '@carbon/react'
import { CheckmarkFilled, ErrorFilled, InformationSquareFilled, WarningAltFilled } from '@carbon/icons-react'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const levels = [
  { id: 'erro', label: 'Falhou', Icon: ErrorFilled, color: 'var(--cds-support-error)' },
  { id: 'alerta', label: 'Degradado', Icon: WarningAltFilled, color: 'var(--cds-support-warning)' },
  { id: 'info', label: 'Em manutenção', Icon: InformationSquareFilled, color: 'var(--cds-support-info)' },
  { id: 'ok', label: 'No ar', Icon: CheckmarkFilled, color: 'var(--cds-support-success)' },
]

const services = ['Site', 'Pagamentos', 'E-mail']

function Indicator({ level }: { level: (typeof levels)[number] }) {
  return (
    <span className="row">
      <level.Icon style={{ fill: level.color }} aria-hidden /> {level.label}
    </span>
  )
}

function Page() {
  const [down, setDown] = useState<string[]>([])
  const [slow, setSlow] = useState<string[]>(['E-mail'])
  const worst = levels[down.length ? 0 : slow.length ? 1 : 3]
  const flip = (list: string[], item: string, on: boolean) => (on ? [...list, item] : list.filter((x) => x !== item))

  return (
    <>
      <p>Indicadores de status mostram a gravidade de algo num relance, para a pessoa saber onde olhar primeiro.</p>

      <Section title="Três de quatro">
        <p>
          São quatro recursos: <b>símbolo, forma, cor e texto</b>. Para cumprir a WCAG, use pelo menos três.
        </p>
        <Compare
          good={{ caption: 'Forma, cor, símbolo e texto.', node: <div className="stack">{levels.map((l) => <Indicator key={l.id} level={l} />)}</div> }}
          bad={{ caption: 'Só cor: ninguém sabe o que cada bolinha quer dizer.', node: <div className="row">{levels.map((l) => <span key={l.id} style={{ width: 12, height: 12, borderRadius: '50%', background: l.color }} />)}</div> }}
        />
      </Section>

      <Section title="Status consolidado">
        <p>Ao juntar vários em um, vale o mais grave.</p>
        <div className="options">
          {services.map((s) => (
            <CheckboxGroup key={s} legendText={s}>
              <Checkbox id={`down-${s}`} labelText="Fora do ar" checked={down.includes(s)} onChange={(_, d) => setDown((l) => flip(l, s, d.checked))} />
              <Checkbox id={`slow-${s}`} labelText="Lento" checked={slow.includes(s)} onChange={(_, d) => setSlow((l) => flip(l, s, d.checked))} />
            </CheckboxGroup>
          ))}
        </div>
        <div className="demo" role="status">
          <Indicator level={worst} />
        </div>
      </Section>

      <Section title="Variantes">
        <Table
          head={['Variante', 'Quando']}
          rows={[
            ['Ícone com rótulo', 'Há espaço e o assunto pede atenção.'],
            ['Forma com rótulo', 'Listas e tabelas densas.'],
            ['Selo com número', 'Quantas novidades há.'],
            ['Selo sem número', 'Há algo novo, sem contar.'],
            ['Diferencial', 'Variação para mais ou para menos, sempre com sinal ou seta.'],
          ]}
        />
      </Section>

      <Section title="Gravidade e excesso">
        <Points
          items={[
            'Alta: exige ação já (erro, falha, confirmação destrutiva).',
            'Média: retorno de uma ação ou andamento, sem pressa.',
            'Baixa: algo pronto para ver ou que mudou.',
            'Se não há o que fazer nem o que destacar, escreva texto simples.',
            'Mais de cinco ou seis indicadores juntos já atrapalham.',
          ]}
        />
        <div className="row">
          <Tag type="red">Alta</Tag>
          <Tag type="warm-gray">Média</Tag>
          <Tag type="blue">Baixa</Tag>
        </div>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators' }
export default page
