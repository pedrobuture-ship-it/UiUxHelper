import { Field, ProgressBar, type ProgressBarProps } from '@fluentui/react-components'
import { example, jsx, propTable, raw, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const colors = [
  { value: 'brand', hint: 'O padrão.' },
  { value: 'success', hint: 'Terminou bem.' },
  { value: 'warning', hint: 'Atenção, por exemplo espaço quase cheio.' },
  { value: 'error', hint: 'Falhou. Troque também o texto para explicar o que fazer.' },
]

const toProps = (v: Values) => ({
  color: v.color as ProgressBarProps['color'],
  thickness: v.thickness as ProgressBarProps['thickness'],
  shape: v.shape as ProgressBarProps['shape'],
  value: v.indeterminate ? undefined : Number(v.value) / 100,
})

const doc: ComponentDoc = {
  controls: [
    { type: 'variant', key: 'color', label: 'Cor', default: 'brand', options: colors },
    { type: 'range', key: 'value', label: 'Progresso (%)', default: 60, min: 0, max: 100, step: 5 },
    { type: 'boolean', key: 'indeterminate', prop: false, label: 'Sem previsão', default: false, hint: 'Só para tarefas curtas: uma barra girando parece travada.' },
    {
      type: 'choice',
      key: 'thickness',
      label: 'Espessura',
      default: 'large',
      options: [
        { value: 'medium', label: 'Fina' },
        { value: 'large', label: 'Grossa' },
      ],
    },
    {
      type: 'choice',
      key: 'shape',
      label: 'Formato',
      default: 'rounded',
      options: [
        { value: 'rounded', label: 'Arredondado' },
        { value: 'square', label: 'Reto' },
      ],
    },
    { type: 'text', key: 'message', prop: 'validationMessage', label: 'Status', default: 'Enviando arquivos …', hint: 'Um verbo terminado em -ndo, com reticências.' },
  ],

  Preview: ({ values }) => (
    <Field className="wide" validationState="none" validationMessage={String(values.message) || undefined}>
      <ProgressBar {...toProps(values)} />
    </Field>
  ),
  Sample: ({ option }) => (
    <div style={{ width: 70 }}>
      <ProgressBar color={option as ProgressBarProps['color']} value={0.6} thickness="large" />
    </div>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Para tarefas que levam <b>mais de um segundo</b>, ou para mostrar quanto de algo foi usado. Se o
          conteúdo tem estrutura conhecida, use o <b>Skeleton</b>.
        </>
      }
      sections={[
        {
          title: 'Previsão',
          good: {
            caption: 'Mostra quanto falta.',
            node: (
              <Field validationState="none" validationMessage="Enviando fotos … 7 de 10">
                <ProgressBar value={0.7} />
              </Field>
            ),
          },
          bad: {
            caption: 'Numa tarefa longa, parece que travou.',
            node: (
              <Field validationState="none" validationMessage="Aguarde.">
                <ProgressBar />
              </Field>
            ),
          },
        },
      ]}
      tips={[
        'Junte etapas relacionadas numa barra só: barra que volta atrás tira a confiança.',
        'Se der erro, troque o status por uma mensagem com o próximo passo.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'ProgressBar'],
      body: jsx(
        'Field',
        [{ text: 'validationState="none"' }, str('message', v.message, '', 'validationMessage')],
        jsx('ProgressBar', [
          raw('value', !v.indeterminate, `value={${Number(v.value) / 100}}`),
          raw('indeterminate', v.indeterminate, '/* sem value, a barra fica animada */'),
          str('color', v.color, 'brand'),
          str('thickness', v.thickness, 'medium'),
          str('shape', v.shape, 'rounded'),
        ]),
      ),
    }),

  props: propTable<ProgressBarProps>()([
    { name: 'value', type: 'number', default: '—', description: 'De 0 a max. Sem valor, a barra fica animada.' },
    { name: 'max', type: 'number', default: '1', description: 'Valor que representa 100%.' },
    { name: 'color', type: "'brand' | 'success' | 'warning' | 'error'", default: "'brand'", description: 'Cor.' },
    { name: 'thickness', type: "'medium' | 'large'", default: "'medium'", description: 'Espessura.' },
    { name: 'shape', type: "'rounded' | 'square'", default: "'rounded'", description: 'Formato das pontas.' },
  ]),
}

export default doc
