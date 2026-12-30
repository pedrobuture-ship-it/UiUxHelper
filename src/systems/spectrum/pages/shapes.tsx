import { useState } from 'react'
import { Cards, Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { px, token } from '../tokens'

const radii = [
  ['corner-radius-small-default', 'Pequeno', 'Controles pequenos, como a caixa de seleção e o botão dentro de um campo'],
  ['corner-radius-medium-default', 'Médio (padrão)', 'A maioria dos componentes e cartões pequenos'],
  ['corner-radius-large-default', 'Grande', 'Cartões médios e grandes, painéis, barras de ferramentas'],
  ['corner-radius-extra-large-default', 'Extra grande', 'Diálogos'],
]

const widths = [
  ['border-width-100', 'Fina: onde há muita densidade, como tabelas e sanfonas'],
  ['border-width-200', 'Média: o padrão, inclusive no contorno de foco'],
  ['border-width-400', 'Grossa'],
]

const box = { border: '2px solid var(--colorBrandBackground)', background: 'var(--colorNeutralBackground2)' }

function Page() {
  const [outer, setOuter] = useState(16)
  const [gap, setGap] = useState(8)

  return (
    <>
      <p>
        Os “estilos de objeto” são cantos, bordas e sombras. No Spectrum 2 o arredondamento ficou mais marcado: quase nada tem canto vivo, salvo onde a precisão
        importa, como o preenchimento de um controle deslizante.
      </p>

      <Section title="Cantos">
        <div className="cards">
          {radii.map(([name, title, use]) => (
            <div key={name} className="info">
              <span aria-hidden="true" style={{ ...box, height: 48, borderRadius: px(name) }} />
              <strong>
                {title}: {token(name)}
              </strong>
              <code>{name}</code>
              <span>{use}</span>
            </div>
          ))}
          <div className="info">
            <span aria-hidden="true" style={{ ...box, height: 48, borderRadius: 999 }} />
            <strong>Total: metade da altura</strong>
            <span>Botão, avatar, busca: chama atenção, então com parcimônia</span>
          </div>
        </div>
      </Section>

      <Section title="Cantos aninhados">
        <p>Para os vãos parecerem iguais, o raio de dentro é o de fora menos a distância. É a conta usada no contorno de foco.</p>
        <Range label="Raio de fora" value={outer} min={0} max={32} unit=" px" onChange={setOuter} />
        <Range label="Distância" value={gap} min={2} max={24} unit=" px" onChange={setGap} />
        <div aria-hidden="true" style={{ ...box, borderRadius: outer, padding: gap, height: 96, width: 200 }}>
          <div style={{ ...box, borderRadius: Math.max(0, outer - gap), height: '100%' }} />
        </div>
        <p>
          Raio de dentro: <b>{Math.max(0, outer - gap)} px</b>. Em composições próprias, a harmonia do conjunto vale mais que a conta exata.
        </p>
      </Section>

      <Section title="Bordas">
        <Table
          head={['Token', 'Espessura', 'Uso']}
          rows={widths.map(([name, use]) => [<code>{name}</code>, token(name), use])}
        />
        <Cards
          items={[
            { title: 'Só quando preciso', text: 'Borda separa, mas também faz ruído. Prefira espaço e títulos.' },
            { title: 'Uma espessura só', text: 'Mude a espessura apenas para dizer algo, como foco ou seleção.' },
          ]}
        />
      </Section>

      <Section title="Divisores">
        <Points items={['De ponta a ponta do contêiner, com as pontas retas.', 'Com folga nas duas pontas, com as pontas arredondadas.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/styles/object-styles/rounding' }

export default page
