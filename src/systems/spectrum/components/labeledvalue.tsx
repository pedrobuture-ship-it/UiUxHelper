import { LabeledValue, TextField } from '@react-spectrum/s2'
import { jsx, line, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const samples: Record<string, { value: string | number | string[]; code: string; format?: Intl.NumberFormatOptions; formatCode?: string }> = {
  text: { value: 'Marina Souza', code: 'value="Marina Souza"' },
  number: { value: 1280.5, code: 'value={1280.5}', format: { style: 'currency', currency: 'BRL' }, formatCode: "formatOptions={{ style: 'currency', currency: 'BRL' }}" },
  list: { value: ['Recife', 'Belém', 'Natal'], code: "value={['Recife', 'Belém', 'Natal']}" },
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Responsável'),
    choice('kind', 'Tipo do valor', 'text', [['text', 'Texto'], ['number', 'Moeda'], ['list', 'Lista']], { prop: 'value' }),
    choice('labelPosition', 'Posição do rótulo', 'top', [['top', 'Acima'], ['side', 'Ao lado']]),
    sizes(),
  ],
  Preview: ({ values }) => {
    const s = samples[String(values.kind)]
    return (
      <LabeledValue
        label={String(values.label)}
        value={s.value as number}
        formatOptions={s.format}
        labelPosition={values.labelPosition as 'top' | 'side'}
        size={values.size as Size}
      />
    )
  },
  Usage: () => (
    <Usage
      intro={
        <>
          LabeledValue mostra um <b>dado só de leitura com rótulo</b>, formatando números, datas e listas conforme o idioma.
        </>
      }
      sections={[
        {
          title: 'Só de leitura',
          good: { caption: 'Texto com rótulo: não parece um campo.', node: <LabeledValue label="CPF" value="***.456.789-**" /> },
          bad: { caption: 'Um campo desativado sugere que dá para editar em algum momento.', node: <TextField label="CPF" defaultValue="***.456.789-**" isDisabled /> },
        },
      ]}
      tips={['Um valor vazio merece um traço ou "Não informado".', 'Num formulário de revisão, alinhe os rótulos como os dos campos.']}
    />
  ),
  code: (v) => {
    const s = samples[String(v.kind)]
    return example({
      imports: ['LabeledValue'],
      body: jsx('LabeledValue', [
        str('label', v.label),
        line(s.code, 'kind'),
        !!s.formatCode && line(s.formatCode, 'kind'),
        str('labelPosition', v.labelPosition, 'top'),
        str('size', v.size, 'M'),
      ]),
    })
  },
  props: propTable<React.ComponentProps<typeof LabeledValue>>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'value', type: 'string | number | Date | string[] | ReactElement', default: '—', description: 'Valor mostrado.' },
    { name: 'formatOptions', type: 'Intl.NumberFormatOptions | …', default: '—', description: 'Como formatar, conforme o tipo.' },
    { name: 'labelPosition', type: "'top' | 'side'", default: "'top'", description: 'Onde fica o rótulo.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'contextualHelp', type: 'ReactNode', default: '—', description: 'Ajuda ao lado do rótulo.' },
  ]),
}

export default doc
