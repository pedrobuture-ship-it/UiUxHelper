import { Copy, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { jsName, token } from '../tokens'

const radii = ['container', 'button', 'input', 'item', 'badge', 'alert', 'popover', 'flashbar']

/** As três sombras descritas na documentação, desenhadas aqui só para ilustrar. */
const shadows = [
  ['Elementos fixos', '0 4px 8px -4px #0006', 'Cabeçalho de tabela e avisos grudados, colunas fixas, painel inferior.'],
  ['Elementos sobrepostos', '0 8px 24px #0006', 'Modal, popover e listas suspensas.'],
  ['Arraste e gatilhos', '0 2px 12px #0007', 'Botões dos painéis e itens sendo arrastados.'],
]

function Page() {
  return (
    <>
      <p>
        O visual é <b>plano, moderno e firme</b>. Sombras aparecem só onde há sobreposição, e as bordas agrupam ou separam.
      </p>

      <Section title="Cantos">
        <p>O raio segue o papel do elemento: pares têm o mesmo; o contêiner, um maior. Clique para copiar.</p>
        <div className="colors">
          {radii.map((name) => (
            <Copy key={name} text={jsName(`border-radius-${name}`)} className="color">
              <span style={{ borderRadius: token(`border-radius-${name}`), border: `2px solid ${token('color-background-button-primary-default')}` }} />
              <b>{name}</b>
              <code>{token(`border-radius-${name}`)}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Sombras">
        <div className="colors">
          {shadows.map(([name, value]) => (
            <div key={name} className="info" style={{ boxShadow: value }}>
              <strong>{name}</strong>
            </div>
          ))}
        </div>
        <Table head={['Sombra', 'Onde']} rows={shadows.map(([name, , use]) => [name, use])} />
      </Section>

      <Section title="Bordas e divisórias">
        <Points
          items={[
            'Há larguras para o leiaute e para elementos interativos.',
            'A cor muda com o componente e o contexto.',
            'Divisórias são usadas com parcimônia, mas sempre do mesmo jeito.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/visual-style/' }

export default page
