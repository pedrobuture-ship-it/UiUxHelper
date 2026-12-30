import { ActionButton, ActionButtonGroup } from '@react-spectrum/s2'
import { useState } from 'react'
import { Cards, Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'
import { px } from '../tokens'

const steps = ['25', '50', '75', '85', '100', '200', '300', '350', '400', '500', '600', '700', '800', '900', '1000']

function Page() {
  const [density, setDensity] = useState<'compact' | 'regular'>('regular')

  return (
    <>
      <p>
        O espaço diz o que está junto, o que está separado e como a tela se organiza: o que fica perto parece relacionado, e a folga dá calma e direciona a
        atenção.
      </p>

      <Section title="Três princípios">
        <Cards
          items={[
            { title: 'Relacional', text: 'Toda distância comunica alguma coisa sobre o que pertence a quê.' },
            { title: 'Proporcional', text: 'Nem tudo cresce no mesmo ritmo: cada escala acompanha os elementos a que serve.' },
            { title: 'Perceptivo', text: 'Os valores seguem a percepção: a escala é geométrica, para as diferenças continuarem visíveis nos tamanhos grandes.' },
          ]}
        />
      </Section>

      <Section title="Escala de leiaute">
        <p>Para a distância entre componentes, padrões e regiões. Clique para copiar o token.</p>
        <div className="ramp">
          {steps.map((s) => {
            const value = px(`spacing-${s}`)
            return (
              <Copy key={s} text={`spacing-${s}`} className="bar">
                <code>spacing-{s}</code>
                <span aria-hidden="true" style={{ width: value }} />
                <small>{value} px</small>
              </Copy>
            )
          })}
        </div>
      </Section>

      <Section title="Dentro do componente">
        <p>
          O espaçamento interno tem escalas próprias e tokens com nome de função (por exemplo, os de base, de lista e de contêiner). A <b>densidade</b> ajusta um
          passo para mais ou para menos, sem mudar o tamanho do componente; só coleções e contêineres a oferecem.
        </p>
        <Segmented label="Densidade" value={density} options={[['compact', 'Compacta'], ['regular', 'Regular']]} onChange={setDensity} />
        <Live>
          <ActionButtonGroup density={density} aria-label="Edição">
            <ActionButton>Cortar</ActionButton>
            <ActionButton>Copiar</ActionButton>
            <ActionButton>Colar</ActionButton>
          </ActionButtonGroup>
        </Live>
      </Section>

      <Section title="Preenchimento de contêineres">
        <Table
          head={['Token', 'Valor', 'Exemplo']}
          rows={[
            ['100', 'Cartão extra pequeno'],
            ['200', 'Painel denso, cartão pequeno'],
            ['300', 'Painel médio, cartão médio'],
            ['400', 'Painel folgado, cartão grande, diálogo no celular'],
            ['500', 'Diálogo no computador'],
            ['600', 'Diálogo que ocupa a tela'],
          ].map(([s, use]) => [<code>spacing-{s}</code>, `${px(`spacing-${s}`)} px`, use])}
        />
      </Section>

      <Section title="Na macro style()">
        <Points items={['gap: 8, padding: 16 e marginStart: 24 seguem a escala; valores fora dela não existem na macro.', 'Prefira gap no contêiner a margens em cada filho.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/layout-and-structure/spacing/overview' }

export default page
