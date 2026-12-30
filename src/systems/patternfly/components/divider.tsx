import { Divider, Flex, FlexItem, type DividerProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const vertical = values.vertical as boolean
  const inset = values.inset && values.inset !== 'none' ? (values.inset as 'insetMd') : undefined
  return (
    <div className="ptf-field">
      <Flex direction={{ default: vertical ? 'row' : 'column' }} alignItems={{ default: 'alignItemsStretch' }} flexWrap={{ default: 'nowrap' }}>
        <FlexItem>Perfil</FlexItem>
        <Divider key={JSON.stringify(values)} orientation={{ default: vertical ? 'vertical' : 'horizontal' }} inset={inset ? { default: inset } : undefined} />
        <FlexItem>Faturamento</FlexItem>
      </Flex>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('vertical', 'Vertical', false, { prop: 'orientation' }),
    choice('inset', 'Recuo', 'none', [['none', 'Nenhum'], ['insetSm', 'P'], ['insetLg', 'M'], ['inset2xl', 'G']], { prop: 'inset' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma linha que <b>separa ou agrupa</b> conteúdo.
        </>
      }
      sections={[
        {
          title: 'Com parcimônia',
          good: { caption: 'Entre dois grupos diferentes.', node: <Demo values={{}} /> },
          bad: { caption: 'Uma linha depois de cada item vira ruído.', node: <div className="ptf-field">{['Um', 'Dois', 'Três', 'Quatro'].map((t) => <div key={t}>{t}<Divider /></div>)}</div> },
        },
      ]}
      tips={['Muitas vezes o espaço em branco já separa o bastante.', 'Em listas e menus, use component="li".']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Divider'],
      body: jsx('Divider', [!!v.vertical && { text: "orientation={{ default: 'vertical' }}", key: 'vertical' }, v.inset !== 'none' && { text: `inset={{ default: '${v.inset}' }}`, key: 'inset' }]),
    }),
  props: propTable<DividerProps>()([
    { name: 'orientation', type: "{ default?: 'horizontal' | 'vertical', md?… }", default: "'horizontal'", description: 'Direção.' },
    { name: 'inset', type: "{ default?: 'insetNone' … 'inset3xl' }", default: '—', description: 'Recuo nas pontas.' },
    { name: 'component', type: "'hr' | 'li' | 'div'", default: "'hr'", description: 'Elemento usado.' },
  ]),
}

export default doc
