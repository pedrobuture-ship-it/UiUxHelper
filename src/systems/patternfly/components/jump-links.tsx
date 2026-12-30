import { JumpLinks, JumpLinksItem, type JumpLinksProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example, lines } from '../kit'

const sections = ['Visão geral', 'Requisitos', 'Instalação', 'Configuração', 'Perguntas']
const long = 'Parágrafo de exemplo para dar altura à seção e permitir a rolagem até o título seguinte. '.repeat(3)

function Demo({ values, id }: { values: Values; id: string }) {
  const vertical = values.isVertical as boolean
  const links = (
    <JumpLinks
      key={`${vertical}-${values.expandable}`}
      isVertical={vertical}
      isCentered={values.isCentered as boolean}
      label={String(values.label) || undefined}
      aria-label={String(values.label) || 'Nesta página'}
      toggleAriaLabel="Abrir a lista de seções"
      scrollableSelector={`#${id}`}
      offset={8}
      expandable={values.expandable ? { default: 'expandable' } : undefined}
      // O PatternFly grava o destino no histórico; o site usa o endereço para navegar, então repetimos o atual.
      shouldReplaceNavHistory
    >
      {sections.slice(0, Number(values.count ?? 4)).map((t, i) => (
        <JumpLinksItem key={t} href={window.location.href} node={`#${id}-${i}`}>
          {t}
        </JumpLinksItem>
      ))}
    </JumpLinks>
  )
  return (
    <div className="ptf-wide" style={{ display: 'flex', flexDirection: vertical ? 'row' : 'column', alignItems: 'flex-start', gap: 12 }}>
      {links}
      <div id={id} className="ptf-box" style={{ flex: 1, minWidth: 0, width: '100%', height: 220, padding: '0 12px' }}>
        {sections.slice(0, Number(values.count ?? 4)).map((t, i) => (
          <section key={t} id={`${id}-${i}`} tabIndex={-1}>
            <h4 style={{ fontWeight: 600 }}>{t}</h4>
            <p>{long}</p>
          </section>
        ))}
      </div>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Nesta página', { prop: 'label' }),
    range('count', 'Seções', 4, [2, 5, 1]),
    bool('isVertical', 'Na vertical', true, { prop: 'isVertical' }),
    bool('expandable', 'Recolhível', false, { prop: 'expandable' }),
    bool('isCentered', 'Centralizar (horizontal)', false, { prop: 'isCentered' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.count}-${values.isCentered}`} values={values} id="pf-jl-preview" />,
  Usage: () => (
    <Usage
      intro={
        <>
          Atalhos para <b>seções da própria página</b>, marcando onde a pessoa está enquanto rola.
        </>
      }
      sections={[
        {
          title: 'Para quê',
          good: { caption: 'Página longa com seções claras.', node: <Demo values={{ label: 'Nesta página', isVertical: true, count: 4 }} id="pf-jl-good" /> },
          bad: {
            caption: 'Não serve para ir a outras páginas: isso é navegação.',
            node: (
              <JumpLinks label="Menu" isVertical>
                <JumpLinksItem href={window.location.href}>Faturamento</JumpLinksItem>
                <JumpLinksItem href={window.location.href}>Sair da conta</JumpLinksItem>
              </JumpLinks>
            ),
          },
        },
      ]}
      tips={['Os nomes repetem os títulos das seções.', 'Em telas pequenas, use a versão recolhível.', 'Dá para aninhar uma JumpLinksList para subseções.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['JumpLinks', 'JumpLinksItem'],
      body: lines(
        '<JumpLinks',
        String(v.label) ? [`  label=${attr(v.label)}`, 'label'] : ['  aria-label="Nesta página"', 'label'],
        !!v.isVertical && ['  isVertical', 'isVertical'],
        !!v.isCentered && ['  isCentered', 'isCentered'],
        !!v.expandable && ["  expandable={{ default: 'expandable' }}", 'expandable'],
        !!v.expandable && '  toggleAriaLabel="Abrir a lista de seções"',
        '  scrollableSelector="#conteudo"',
        '>',
        ...sections.slice(0, Number(v.count)).map((t, i): [string, string] => [`  <JumpLinksItem href="#secao-${i + 1}">${t}</JumpLinksItem>`, 'count']),
        '</JumpLinks>',
      ),
    }),
  props: propTable<JumpLinksProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Título da lista.' },
    { name: 'isVertical', type: 'boolean', default: 'false', description: 'Lista em coluna.' },
    { name: 'isCentered', type: 'boolean', default: 'false', description: 'Centraliza a versão horizontal.' },
    { name: 'scrollableSelector', type: 'string', default: '—', description: 'Elemento que rola; liga o acompanhamento da posição.' },
    { name: 'offset', type: 'number', default: '0', description: 'Folga ao rolar, para cabeçalhos fixos.' },
    { name: 'expandable', type: "{ default?: 'expandable' | 'nonExpandable', md?… }", default: '—', description: 'Vira uma caixa que abre e fecha.' },
  ]),
}

export default doc
