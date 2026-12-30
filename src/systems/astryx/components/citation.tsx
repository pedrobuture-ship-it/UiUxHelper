import { Citation, type CitationProps } from '@astryxdesign/core/Citation'
import { Text } from '@astryxdesign/core/Text'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const url = 'https://exemplo.com.br/relatorio'

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Formato', 'label', [['label', 'Título'], ['number', 'Número']]),
    txt('title', 'Título da fonte', 'Relatório anual', { prop: 'source.title' }),
    range('number', 'Número', 1, [1, 9, 1]),
  ],
  Preview: ({ values }) => (
    <NoNavigation className="ax-wide">
      <Text>
        As vendas online cresceram no último ano <Citation source={{ title: String(values.title), url }} number={Number(values.number)} variant={values.variant as CitationProps['variant']} />.
      </Text>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={<>Citation põe a <b>fonte ao lado da afirmação</b>, em artigos e em respostas geradas por IA.</>}
      sections={[
        {
          title: 'Um formato por texto',
          good: {
            caption: 'Notas numeradas em todo o parágrafo.',
            node: <NoNavigation><Text>Custos caíram <Citation source={{ title: 'Balanço', url }} number={1} variant="number" /> e a receita subiu <Citation source={{ title: 'Censo', url }} number={2} variant="number" />.</Text></NoNavigation>,
          },
          bad: {
            caption: 'Misturar os dois formatos quebra o ritmo.',
            node: <NoNavigation><Text>Custos caíram <Citation source={{ title: 'Balanço', url }} number={1} variant="number" /> e a receita subiu <Citation source={{ title: 'Censo', url }} number={2} />.</Text></NoNavigation>,
          },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Citation'],
      body: jsx('Citation', [
        line(`source={{ title: '${String(v.title).replaceAll("'", "\\'")}', url: '${url}' }}`, 'title'),
        num('number', v.number),
        str('variant', v.variant, 'label'),
      ]),
    }),
  props: propTable<CitationProps>()([
    { name: 'source', type: '{ title?, url?, src?, icon? }', default: '—', description: 'Dados da fonte.' },
    { name: 'number', type: 'number', default: '—', description: 'Ordem da citação.' },
    { name: 'variant', type: "'label' | 'number'", default: "'label'", description: 'Etiqueta com título ou número.' },
  ]),
}

export default doc
