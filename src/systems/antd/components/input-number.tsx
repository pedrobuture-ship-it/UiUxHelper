import { InputNumber, type InputNumberProps } from 'antd'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, sizeControl, sizeDoc, statusControl, statusDoc, variantDoc } from '../kit'

const doc: ComponentDoc = {
  controls: [
    select(
      'kind',
      'Tipo de número',
      'inteiro',
      [
        ['inteiro', 'Quantidade', 'Contagem inteira.'],
        ['decimal', 'Decimal com vírgula', 'Medidas como peso e altura.'],
        ['moeda', 'Valor em reais', 'O prefixo fica fora do número digitado.'],
        ['percent', 'Porcentagem'],
      ],
      { prop: false },
    ),
    choice('mode', 'Botões', 'input', [
      ['input', 'No canto', 'Aparecem ao passar o mouse.'],
      ['spinner', 'Nas pontas', 'Menos e mais sempre visíveis.'],
    ]),
    range('step', 'Passo', 1, [1, 25, 1]),
    bool('limit', 'Limitar de 0 a 100', false, { prop: 'min / max' }),
    bool('controls', 'Mostrar botões', true),
    sizeControl(),
    fieldVariant(),
    statusControl(),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values: v }) => (
    <InputNumber
      key={`${v.kind}`}
      className="an-field"
      aria-label="Valor"
      defaultValue={v.kind === 'moeda' ? 49.9 : v.kind === 'decimal' ? 1.5 : 10}
      mode={v.mode as 'input'}
      step={Number(v.step)}
      min={v.limit ? 0 : undefined}
      max={v.limit ? 100 : undefined}
      decimalSeparator=","
      precision={v.kind === 'moeda' ? 2 : v.kind === 'decimal' ? 1 : 0}
      prefix={v.kind === 'moeda' ? 'R$' : undefined}
      suffix={v.kind === 'percent' ? '%' : undefined}
      controls={v.controls as boolean}
      size={v.size as Size}
      variant={v.variant as FieldVariant}
      status={(v.status || undefined) as InputNumberProps['status']}
      disabled={v.disabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Campo para <b>quantidades</b>, com setas, limites, passo e precisão.</>}
      sections={[
        {
          title: 'Número ou texto',
          good: { caption: 'Quantidade se soma e tem mínimo.', node: <InputNumber aria-label="Quantidade" min={1} defaultValue={2} mode="spinner" /> },
          bad: { caption: 'CPF, CEP e telefone são texto: somar não faz sentido.', node: <InputNumber aria-label="CEP" defaultValue={80010000} /> },
        },
      ]}
      tips={['Mostre a unidade no prefixo ou sufixo, não no rótulo apenas.', 'Com decimalSeparator="," o número é digitado como se escreve em português.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['InputNumber'],
      body: jsx('InputNumber', [
        line('aria-label="Valor"'),
        line(`defaultValue={${v.kind === 'moeda' ? 49.9 : v.kind === 'decimal' ? 1.5 : 10}}`, 'kind'),
        str('mode', v.mode, 'input'),
        num('step', v.step, 1),
        !!v.limit && { key: 'limit', text: 'min={0}' },
        !!v.limit && { key: 'limit', text: 'max={100}' },
        (v.kind === 'moeda' || v.kind === 'decimal') && { key: 'kind', text: 'decimalSeparator=","' },
        (v.kind === 'moeda' || v.kind === 'decimal') && { key: 'kind', text: `precision={${v.kind === 'moeda' ? 2 : 1}}` },
        v.kind === 'moeda' && { key: 'kind', text: 'prefix="R$"' },
        v.kind === 'percent' && { key: 'kind', text: 'suffix="%"' },
        !v.controls && { key: 'controls', text: 'controls={false}' },
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'outlined'),
        str('status', v.status, ''),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<InputNumberProps>()([
    { name: 'value', type: 'number', default: '—', description: 'Valor controlado.' },
    { name: 'min', type: 'number', default: '—', description: 'Menor valor.' },
    { name: 'max', type: 'number', default: '—', description: 'Maior valor.' },
    { name: 'step', type: 'number | string', default: '1', description: 'Quanto cada seta soma.' },
    { name: 'precision', type: 'number', default: '—', description: 'Casas decimais.' },
    { name: 'decimalSeparator', type: 'string', default: '—', description: 'Separador decimal.' },
    { name: 'mode', type: "'input' | 'spinner'", default: "'input'", description: 'Onde ficam os botões.' },
    { name: 'controls', type: 'boolean | { upIcon, downIcon }', default: '—', description: 'Mostra os botões.' },
    { name: 'prefix', type: 'ReactNode', default: '—', description: 'Antes do número.' },
    { name: 'suffix', type: 'ReactNode', default: '—', description: 'Depois do número.' },
    { name: 'formatter', type: 'função', default: '—', description: 'Como exibir; use junto de parser.' },
    { name: 'stringMode', type: 'boolean', default: 'false', description: 'Valor como texto, para alta precisão.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Mudou o valor.' },
    sizeDoc,
    variantDoc,
    statusDoc,
    disabledDoc,
  ]),
}

export default doc
