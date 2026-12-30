import { Progress, type ProgressProps } from '@patternfly/react-core'
import { jsx, propTable } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example } from '../kit'

function Demo({ values }: { values: Values }) {
  const variant = values.variant && values.variant !== 'none' ? (values.variant as ProgressProps['variant']) : undefined
  return (
    <div className="ptf-wide">
      <Progress
        value={Number(values.value)}
        title={String(values.title)}
        aria-label={values.title ? undefined : 'Progresso'}
        size={values.size as ProgressProps['size']}
        measureLocation={values.measure as ProgressProps['measureLocation']}
        variant={variant}
        helperText={values.helper ? 'Copiando arquivos…' : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Implantando', { prop: 'title' }),
    range('value', 'Valor', 40, [0, 100, 5], { prop: 'value' }),
    choice('size', 'Espessura', 'md', [['sm', 'P'], ['md', 'M'], ['lg', 'G']], { prop: 'size' }),
    choice('measure', 'Onde vai o número', 'top', [['top', 'Em cima'], ['outside', 'Ao lado'], ['inside', 'Dentro'], ['none', 'Sem número']], { prop: 'measureLocation' }),
    choice('variant', 'Resultado', 'none', [['none', 'Em andamento'], ['success', 'Sucesso'], ['warning', 'Atenção'], ['danger', 'Falha']], { prop: 'variant' }),
    bool('helper', 'Texto de apoio', false, { prop: 'helperText' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma barra que mostra <b>quanto de uma operação já passou</b>.
        </>
      }
      sections={[
        {
          title: 'Medida',
          good: { caption: 'Com valor conhecido, a pessoa sabe quanto falta.', node: <Demo values={{ title: 'Enviando imagem', value: 60, measure: 'top' }} /> },
          bad: { caption: 'Sem título nem número, não se sabe o que está andando.', node: <Demo values={{ title: '', value: 60, measure: 'none' }} /> },
        },
      ]}
      tips={['Para menos de 4 segundos, ou sem como medir, use um Spinner.', 'Nunca os dois juntos.', 'Percentual serve para esperas curtas; para as longas, pode ajudar dizer o tempo.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Progress', 'ProgressSize', 'ProgressMeasureLocation', ...(v.variant !== 'none' ? ['ProgressVariant'] : [])],
      body: jsx('Progress', [
        { text: `value={${v.value}}`, key: 'value' },
        { text: `title=${attr(v.title)}`, key: 'title' },
        !v.title && { text: 'aria-label="Progresso"', key: 'title' },
        { text: `size={ProgressSize.${v.size}}`, key: 'size' },
        { text: `measureLocation={ProgressMeasureLocation.${v.measure}}`, key: 'measure' },
        v.variant !== 'none' && { text: `variant={ProgressVariant.${v.variant}}`, key: 'variant' },
        !!v.helper && { text: 'helperText="Copiando arquivos…"', key: 'helper' },
      ]),
    }),
  props: propTable<ProgressProps>()([
    { name: 'value', type: 'number', default: '0', description: 'Valor atual.' },
    { name: 'title', type: 'ReactNode', default: '—', description: 'O que está andando.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: '—', description: 'Espessura.' },
    { name: 'measureLocation', type: "'top' | 'outside' | 'inside' | 'none'", default: "'top'", description: 'Onde o número aparece.' },
    { name: 'variant', type: "'success' | 'warning' | 'danger'", default: '—', description: 'Resultado.' },
    { name: 'min', type: 'number', default: '0', description: 'Início da escala.' },
    { name: 'max', type: 'number', default: '100', description: 'Fim da escala.' },
    { name: 'helperText', type: 'ReactNode', default: '—', description: 'Texto abaixo da barra.' },
  ]),
}

export default doc
