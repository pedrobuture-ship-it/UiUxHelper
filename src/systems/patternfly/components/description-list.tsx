import { DescriptionList, DescriptionListDescription, DescriptionListGroup, DescriptionListTerm, type DescriptionListProps } from '@patternfly/react-core'
import { propTable } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const terms = [
  ['Nome', 'pagamentos'],
  ['Ambiente', 'Produção'],
  ['Versão', '2.14.0'],
  ['Responsável', 'Equipe de cobrança'],
  ['Criado em', '12/03/2026'],
  ['Réplicas', '3'],
]

function Demo({ values }: { values: Values }) {
  const columns = String(values.columns ?? '1Col') as '1Col' | '2Col' | '3Col'
  return (
    <div className="ptf-wide">
      <DescriptionList
        aria-label="Detalhes do serviço"
        isHorizontal={values.isHorizontal as boolean}
        isCompact={values.isCompact as boolean}
        isFluid={values.isFluid as boolean}
        displaySize={values.displaySize as DescriptionListProps['displaySize']}
        columnModifier={{ default: columns }}
      >
        {terms.slice(0, Number(values.count ?? 4)).map(([term, value]) => (
          <DescriptionListGroup key={term}>
            <DescriptionListTerm>{term}</DescriptionListTerm>
            <DescriptionListDescription>{value}</DescriptionListDescription>
          </DescriptionListGroup>
        ))}
      </DescriptionList>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('columns', 'Colunas', '1Col', [['1Col', '1'], ['2Col', '2'], ['3Col', '3']], { prop: 'columnModifier' }),
    choice('displaySize', 'Tamanho do valor', 'default', [['default', 'Padrão'], ['lg', 'Grande'], ['2xl', 'Destaque']], { prop: 'displaySize' }),
    range('count', 'Termos', 4, [2, 6, 1]),
    bool('isHorizontal', 'Termo ao lado', false, { prop: 'isHorizontal' }),
    bool('isCompact', 'Compacta', false, { prop: 'isCompact' }),
    bool('isFluid', 'Largura flexível do termo', false, { prop: 'isFluid', hint: 'Combina com termo ao lado.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Pares de <b>termo e valor</b> sobre um mesmo objeto, como a aba de detalhes de um recurso.
        </>
      }
      sections={[
        {
          title: 'Um assunto',
          good: { caption: 'Todos os pares descrevem o mesmo serviço.', node: <Demo values={{ columns: '2Col', count: 4 }} /> },
          bad: { caption: 'Termo e valor grandes para tudo tiram o destaque do que importa.', node: <Demo values={{ columns: '1Col', count: 4, displaySize: '2xl' }} /> },
        },
      ]}
      tips={['O valor pode ser texto ou link.', 'Termos que pedem explicação ganham um popover com sublinhado pontilhado.', 'Vários objetos para comparar pedem tabela.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DescriptionList', 'DescriptionListGroup', 'DescriptionListTerm', 'DescriptionListDescription'],
      body: lines(
        '<DescriptionList',
        '  aria-label="Detalhes do serviço"',
        !!v.isHorizontal && ['  isHorizontal', 'isHorizontal'],
        !!v.isCompact && ['  isCompact', 'isCompact'],
        !!v.isFluid && ['  isFluid', 'isFluid'],
        v.displaySize !== 'default' && [`  displaySize="${v.displaySize}"`, 'displaySize'],
        v.columns !== '1Col' && [`  columnModifier={{ default: '${v.columns}' }}`, 'columns'],
        '>',
        ...terms.slice(0, Number(v.count)).flatMap(([term, value]): [string, string][] => [
          ['  <DescriptionListGroup>', 'count'],
          [`    <DescriptionListTerm>${term}</DescriptionListTerm>`, 'count'],
          [`    <DescriptionListDescription>${value}</DescriptionListDescription>`, 'count'],
          ['  </DescriptionListGroup>', 'count'],
        ]),
        '</DescriptionList>',
      ),
    }),
  props: propTable<DescriptionListProps>()([
    { name: 'isHorizontal', type: 'boolean', default: 'false', description: 'Termo à esquerda do valor.' },
    { name: 'columnModifier', type: "{ default?: '1Col' | '2Col' | '3Col', md?… }", default: '—', description: 'Número de colunas por largura.' },
    { name: 'isAutoFit', type: 'boolean', default: 'false', description: 'Distribui os grupos conforme couberem.' },
    { name: 'displaySize', type: "'default' | 'lg' | '2xl'", default: "'default'", description: 'Tamanho do valor.' },
    { name: 'isCompact', type: 'boolean', default: 'false', description: 'Menos espaçamento.' },
    { name: 'isFluid', type: 'boolean', default: 'false', description: 'Na horizontal, a coluna do termo se ajusta ao texto.' },
  ]),
}

export default doc
