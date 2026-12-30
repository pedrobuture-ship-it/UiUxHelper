import { Breadcrumb, BreadcrumbHeading, BreadcrumbItem, type BreadcrumbItemProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, lines } from '../kit'

const path = ['Início', 'Projetos', 'Loja virtual', 'Implantações', 'Produção']

function Demo({ values }: { values: Values }) {
  const levels = path.slice(0, Number(values.levels) - 1)
  const current = String(values.current)
  return (
    <NoNavigation>
      <Breadcrumb aria-label="Você está em">
        {levels.map((t) => (
          <BreadcrumbItem key={t} to="#nivel">
            {t}
          </BreadcrumbItem>
        ))}
        {values.heading ? (
          <BreadcrumbHeading to="#atual">{current}</BreadcrumbHeading>
        ) : (
          <BreadcrumbItem to="#atual" isActive>
            {current}
          </BreadcrumbItem>
        )}
      </Breadcrumb>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('current', 'Página atual', 'Configurações'),
    range('levels', 'Níveis', 3, [2, 6, 1]),
    bool('heading', 'Página atual como título', false, { hint: 'BreadcrumbHeading: a trilha faz também o papel de título.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra <b>onde a página está</b> na hierarquia do site e permite subir de nível.
        </>
      }
      sections={[
        {
          title: 'O que mostrar',
          good: { caption: 'A posição na hierarquia, com a página atual por último.', node: <Demo values={{ levels: 3, current: 'Loja virtual' }} /> },
          bad: {
            caption: 'Não é o histórico de navegação da pessoa.',
            node: (
              <NoNavigation>
                <Breadcrumb aria-label="Histórico (exemplo ruim)">
                  {['Início', 'Ajuda', 'Início', 'Busca', 'Início'].map((t, i) => (
                    <BreadcrumbItem key={i} to="#x" isActive={i === 4}>
                      {t}
                    </BreadcrumbItem>
                  ))}
                </Breadcrumb>
              </NoNavigation>
            ),
          },
        },
      ]}
      tips={['Complementa a navegação principal; não a substitui.', 'Vale mais quando o menu principal não está sempre visível.', 'Fica logo abaixo da faixa do topo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Breadcrumb', 'BreadcrumbItem', ...(v.heading ? ['BreadcrumbHeading'] : [])],
      body: lines(
        '<Breadcrumb aria-label="Você está em">',
        ...path.slice(0, Number(v.levels) - 1).map((t): [string, string] => [`  <BreadcrumbItem to="/nivel">${t}</BreadcrumbItem>`, 'levels']),
        v.heading
          ? [`  <BreadcrumbHeading to="/atual">{${JSON.stringify(String(v.current))}}</BreadcrumbHeading>`, 'heading']
          : [`  <BreadcrumbItem to="/atual" isActive>{${JSON.stringify(String(v.current))}}</BreadcrumbItem>`, 'current'],
        '</Breadcrumb>',
      ),
    }),
  props: propTable<BreadcrumbItemProps>()([
    { name: 'to', type: 'string', default: '—', description: 'Destino do item.' },
    { name: 'isActive', type: 'boolean', default: 'false', description: 'Marca a página atual.' },
    { name: 'component', type: 'React.ElementType', default: "'a'", description: 'Para usar o link do seu roteador.' },
    { name: 'render', type: '({ className, ariaCurrent }) => ReactNode', default: '—', description: 'Desenha o item do seu jeito.' },
    { name: 'isDropdown', type: 'boolean', default: 'false', description: 'Item que abre um menu (para níveis recolhidos).' },
  ]),
}

export default doc
