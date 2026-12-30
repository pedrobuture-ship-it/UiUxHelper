import { InputNumber, type InputNumberProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, num, propTable, raw, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<number | string | undefined>(10)
  return (
    <InputNumber
      value={value}
      onChange={(next) => setValue(next as number | undefined)}
      min={0}
      max={100}
      step={Number(v.step)}
      theme={v.theme as InputNumberProps['theme']}
      size={v.size as InputNumberProps['size']}
      status={v.status as Status}
      decimalPlaces={v.decimals ? 2 : undefined}
      suffix={v.suffix ? 'kg' : undefined}
      autoWidth={v.autoWidth as boolean}
      readonly={v.readonly as boolean}
      disabled={v.disabled as boolean}
      inputProps={{ name: 'quantidade' }}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('theme', 'Botões', 'row', [['row', 'Dos lados'], ['column', 'Empilhados'], ['normal', 'Sem botões']]),
    sizeControl(),
    range('step', 'Passo', 1, [1, 20, 1]),
    statusControl(),
    bool('decimals', '2 casas decimais', false, { prop: 'decimalPlaces' }),
    bool('suffix', 'Unidade', false, { prop: 'suffix' }),
    bool('autoWidth', 'Largura automática', false, { prop: 'autoWidth' }),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>InputNumber serve para <b>ajustar um número com precisão</b> dentro de um intervalo curto, de passo em passo.</>}
      sections={[
        {
          title: 'Quantidade, não código',
          good: { caption: 'Somar e subtrair faz sentido.', node: <label className="row">Ingressos <InputNumber defaultValue={2} min={1} max={6} /></label> },
          bad: { caption: 'Um CEP não se ajusta de um em um: use Input.', node: <label className="row">CEP <InputNumber defaultValue={80000000} theme="row" /></label> },
        },
      ]}
      tips={['Defina mínimo e máximo: no limite, o botão fica desativado.', 'Comece num valor comum, que nem sempre é o mínimo.', 'Para ver a proporção enquanto ajusta, combine com Slider.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['InputNumber'],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines('const [value, setValue] = useState<number | undefined>(10)'),
      body: jsx('InputNumber', [
        line('value={value}'),
        line('onChange={(next) => setValue(next as number | undefined)}'),
        line('min={0}'),
        line('max={100}'),
        num('step', v.step, 1),
        str('theme', v.theme, 'row'),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        raw('decimals', v.decimals, 'decimalPlaces={2}'),
        raw('suffix', v.suffix, 'suffix="kg"'),
        flag('autoWidth', v.autoWidth),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<InputNumberProps>()([
    { name: 'value', type: 'number | string', default: '—', description: 'Valor (ou defaultValue).' },
    { name: 'min', type: 'number | string', default: '-Infinity', description: 'Menor valor.' },
    { name: 'max', type: 'number | string', default: 'Infinity', description: 'Maior valor.' },
    { name: 'step', type: 'number | string', default: '1', description: 'Passo dos botões.' },
    { name: 'theme', type: "'column' | 'row' | 'normal'", default: "'row'", description: 'Posição dos botões.' },
    sizeDoc,
    statusDoc,
    { name: 'decimalPlaces', type: 'number', default: '—', description: 'Casas decimais.' },
    { name: 'suffix', type: 'TNode', default: '—', description: 'Unidade, depois do número.' },
    { name: 'autoWidth', type: 'boolean', default: 'false', description: 'Largura do conteúdo.' },
    { name: 'largeNumber', type: 'boolean', default: 'false', description: 'Trata números enormes como texto.' },
    { name: 'readonly', type: 'boolean', default: '—', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onChange', type: '(value, context) => void', default: '—', description: 'Mudou.' },
  ]),
}

export default doc
