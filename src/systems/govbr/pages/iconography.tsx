import { Cards, Copy, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const icons = ['search', 'home', 'bars', 'times', 'check', 'plus', 'trash', 'pen', 'download', 'upload', 'user', 'bell', 'question-circle', 'info-circle', 'exclamation-triangle', 'calendar', 'filter', 'print', 'share-alt', 'chevron-right']

function Page() {
  return (
    <>
      <p>
        O padrão usa os ícones do <b>Font Awesome 5</b>, no estilo <b>Solid</b>. O estilo Brands fica só para marcas.
      </p>

      <Section title="Exemplos">
        <p>Clique para copiar a marcação.</p>
        <div className="icons">
          {icons.map((name) => (
            <Copy key={name} text={`<i className="fas fa-${name}" aria-hidden="true" />`}>
              <i className={`fas fa-${name}`} style={{ fontSize: 20 }} aria-hidden="true" />
              <code>{name}</code>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Decorativo ou semântico">
        <Cards
          items={[
            { title: 'Decorativo', text: 'Só reforça o texto ao lado. Esconda do leitor de tela com aria-hidden.' },
            { title: 'Semântico', text: 'Carrega o significado sozinho, como num botão sem texto. Precisa de rótulo.' },
          ]}
        />
      </Section>

      <Section title="Tamanhos">
        <Table
          head={['Variável', 'Valor']}
          rows={[
            [<code>--icon-size-xs</code>, '8px'],
            [<code>--icon-size-sm</code>, '12px'],
            [<code>--icon-size-base</code>, '16px'],
            [<code>--icon-size-lg</code>, '20px'],
            [<code>--icon-size-2x</code>, '32px'],
            [<code>--icon-size-3x</code>, '48px'],
          ]}
        />
      </Section>

      <Section title="Área de interação">
        <Points
          items={[
            'Com mouse, no mínimo 24×24px; no toque, 48×48px, mesmo que o desenho seja menor.',
            'Se faltar um ícone, desenhe na mesma grade do Font Awesome, para não destoar.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/iconografia' }

export default page
