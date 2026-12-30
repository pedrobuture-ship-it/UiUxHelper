import { NumberField } from '@react-spectrum/s2'
import type { ComponentProps } from 'react'
import { flag, jsx, line, num, propTable, raw } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, fieldControls, fieldDocs, fieldLines, fieldProps, labelKey } from '../kit'

type NumberFieldProps = ComponentProps<typeof NumberField>

const formats: Record<string, { options: Intl.NumberFormatOptions; code: string; value: number; step: number }> = {
  decimal: { options: {}, code: '', value: 3, step: 1 },
  currency: { options: { style: 'currency', currency: 'BRL' }, code: "{ style: 'currency', currency: 'BRL' }", value: 120, step: 10 },
  percent: { options: { style: 'percent' }, code: "{ style: 'percent' }", value: 0.25, step: 0.05 },
  unit: { options: { style: 'unit', unit: 'centimeter' }, code: "{ style: 'unit', unit: 'centimeter' }", value: 30, step: 1 },
}

const toProps = (v: Values): NumberFieldProps => ({
  ...fieldProps(v),
  formatOptions: formats[String(v.format)].options,
  defaultValue: formats[String(v.format)].value,
  step: formats[String(v.format)].step,
  minValue: 0,
  hideStepper: v.hideStepper as boolean,
})

const doc: ComponentDoc = {
  controls: [
    ...fieldControls('Quantidade'),
    choice('format', 'Formato', 'decimal', [['decimal', 'Número'], ['currency', 'Real'], ['percent', '%'], ['unit', 'cm']], { prop: 'formatOptions', hint: 'Segue o idioma do Provider.' }),
    bool('hideStepper', 'Sem botões de passo'),
  ],
  Preview: ({ values }) => <NumberField key={String(values.format) + labelKey(values)} {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          NumberField recebe uma <b>quantidade</b>: aceita digitação, setas e botões de passo, e formata conforme o idioma.
        </>
      }
      sections={[
        {
          title: 'Número ou texto',
          good: { caption: 'Quantidade: faz sentido somar e subtrair.', node: <NumberField label="Ingressos" defaultValue={2} minValue={1} /> },
          bad: { caption: 'CEP, telefone e documento são texto, não quantidade.', node: <NumberField label="CEP" defaultValue={1310100} /> },
        },
      ]}
      tips={['Dê um valor inicial em vez de um exemplo dentro do campo.', 'Defina minValue e maxValue quando houver limites.', 'Se o valor digitado não servir, o campo volta a um número válido.']}
    />
  ),
  code: (v) => {
    const f = formats[String(v.format)]
    return example({
      imports: ['NumberField'],
      body: jsx('NumberField', [
        ...fieldLines(v),
        line(`defaultValue={${f.value}}`, 'format'),
        line('minValue={0}'),
        num('format', f.step, 1, 'step'),
        raw('format', f.code, `formatOptions={${f.code}}`),
        flag('hideStepper', v.hideStepper),
      ]),
    })
  },
  props: propTable<NumberFieldProps>()([
    ...fieldDocs,
    { name: 'value', type: 'number', default: '—', description: 'Valor, quando controlado.' },
    { name: 'defaultValue', type: 'number', default: '—', description: 'Valor inicial.' },
    { name: 'onChange', type: '(value: number) => void', default: '—', description: 'Chamado quando o valor é confirmado.' },
    { name: 'minValue', type: 'number', default: '—', description: 'Menor valor.' },
    { name: 'maxValue', type: 'number', default: '—', description: 'Maior valor.' },
    { name: 'step', type: 'number', default: '—', description: 'Tamanho do passo.' },
    { name: 'formatOptions', type: 'Intl.NumberFormatOptions', default: '—', description: 'Moeda, porcentagem, unidade.' },
    { name: 'hideStepper', type: 'boolean', default: 'false', description: 'Esconde os botões de passo.' },
  ]),
}

export default doc
