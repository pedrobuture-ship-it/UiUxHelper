import { Spinner, type SpinnerProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const Demo = ({ values }: { values: Values }) => <Spinner size={values.size as SpinnerProps['size']} isInline={values.isInline as boolean} aria-label="Carregando" />

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'xl', [['sm', 'PP'], ['md', 'P'], ['lg', 'M'], ['xl', 'G']], { prop: 'size' }),
    bool('isInline', 'Na linha do texto', false, { prop: 'isInline' }),
  ],
  Preview: ({ values }) => (values.isInline ? <span><Demo values={values} /> Salvando…</span> : <Demo values={values} />),
  Usage: () => (
    <Usage
      intro={
        <>
          Indica que <b>algo está carregando</b>, sem dizer quanto falta.
        </>
      }
      sections={[
        {
          title: 'Onde',
          good: { caption: 'No centro da área que está carregando.', node: <div style={{ display: 'grid', placeItems: 'center', height: 80, width: '100%' }}><Demo values={{ size: 'lg' }} /></div> },
          bad: { caption: 'Vários giros espalhados competem pela atenção.', node: <span style={{ display: 'flex', gap: 24 }}>{[1, 2, 3, 4].map((n) => <Demo key={n} values={{ size: 'lg' }} />)}</span> },
        },
      ]}
      tips={['Espera de 1 a 5 segundos, com formato desconhecido.', 'Com a estrutura já conhecida, prefira o esqueleto; com valor mensurável, a barra de progresso.', 'Dê um aria-label que diga o que carrega.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Spinner'],
      body: jsx('Spinner', [{ text: `size="${v.size}"`, key: 'size' }, !!v.isInline && { text: 'isInline', key: 'isInline' }, { text: 'aria-label="Carregando"' }]),
    }),
  props: propTable<SpinnerProps>()([
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'xl'", description: 'Tamanho.' },
    { name: 'diameter', type: 'string', default: '—', description: 'Diâmetro sob medida.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'Do tamanho do texto ao redor.' },
    { name: 'aria-label', type: 'string', default: "'Contents'", description: 'Nome lido por leitores de tela.' },
  ]),
}

export default doc
