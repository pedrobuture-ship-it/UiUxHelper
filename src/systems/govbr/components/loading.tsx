import { BrLoading, type BrLoadingProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [txt('label', 'Legenda', 'Consultando a base…'), bool('large', 'Grande', true)],
  Preview: ({ values }) => <BrLoading label={String(values.label) || undefined} large={values.large as boolean} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Indicador de andamento: avisa que o sistema <b>está trabalhando</b> quando não dá para saber quanto falta.
        </>
      }
      sections={[
        {
          title: 'Legenda',
          good: { caption: 'Diz o que está acontecendo.', node: <BrLoading label="Enviando o documento…" /> },
          bad: { caption: 'Espera sem explicação parece travamento.', node: <BrLoading /> },
        },
      ]}
      tips={['Abaixo de um segundo, não mostre nada.', 'Para esperas longas, informe o que a pessoa pode fazer enquanto isso.']}
    />
  ),
  code: (v) => example({ imports: ['BrLoading'], body: jsx('BrLoading', [!!v.label && str('label', v.label), flag('large', v.large)]) }),
  props: propTable<BrLoadingProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Texto abaixo do indicador.' },
    { name: 'large', type: 'boolean', default: 'false', description: 'Versão maior.' },
  ]),
}

export default doc
