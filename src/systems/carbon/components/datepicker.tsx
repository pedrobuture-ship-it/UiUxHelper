import { DatePicker, DatePickerInput, type DatePickerProps } from '@carbon/react'
import { useState } from 'react'
import { Portuguese } from 'flatpickr/dist/l10n/pt.js'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { Overlay } from '../context'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  // Montado sobre a janela, para o calendário não ser cortado pelo painel de código.
  const [mount, setMount] = useState<HTMLElement | null>(null)
  const type = values.datePickerType as 'simple' | 'single' | 'range'
  const size = values.size as 'md'
  const input = (id: string, label: string) => (
    <DatePickerInput id={id} labelText={label} placeholder="dd/mm/aaaa" size={size} invalid={values.invalid as boolean} invalidText="Data inválida" disabled={values.disabled as boolean} />
  )
  // Sem destino o calendário iria para o body, fora do CSS; a chave recria quando ele chega.
  return (
    <>
      <Overlay>
        <div ref={setMount} style={{ position: 'relative' }} />
      </Overlay>
    <DatePicker key={`${type}-${!!mount}`} datePickerType={type} dateFormat="d/m/Y" locale={Portuguese} appendTo={mount ?? undefined} readOnly={values.readOnly as boolean}>
      {type === 'range' ? input('dp-start', `${values.labelText} (início)`) : input('dp-one', String(values.labelText))}
      {type === 'range' && input('dp-end', `${values.labelText} (fim)`)}
    </DatePicker>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('datePickerType', 'Tipo', 'single', [['simple', 'Só digitar', 'Para datas que a pessoa sabe de cor, como nascimento.'], ['single', 'Com calendário'], ['range', 'Período']]),
    txt('labelText', 'Rótulo', 'Entrega'),
    choice('size', 'Tamanho', 'md', ['sm', 'md', 'lg']),
    bool('invalid', 'Erro'),
    bool('readOnly', 'Só leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Datas digitadas ou escolhidas num calendário." tips={['Mostre o formato esperado.', 'Para uma data distante, deixar digitar é mais rápido que folhear meses.', 'O calendário vem em inglês; passe o locale para traduzir.']} />,
  code: (v) =>
    example({
      imports: ['DatePicker', 'DatePickerInput'],
      extraImports: [{ text: "import { Portuguese } from 'flatpickr/dist/l10n/pt.js'" }],
      body: jsx('DatePicker', [str('datePickerType', v.datePickerType, 'simple'), { text: 'dateFormat="d/m/Y"' }, { text: 'locale={Portuguese}' }, flag('readOnly', v.readOnly)], [
        line(`<DatePickerInput id="inicio" labelText="${String(v.labelText).replace(/["<>{}]/g, '')}" placeholder="dd/mm/aaaa"${v.size === 'md' ? '' : ` size="${v.size}"`}${v.invalid ? ' invalid' : ''}${v.disabled ? ' disabled' : ''} />`, 'labelText'),
        ...(v.datePickerType === 'range' ? [line('<DatePickerInput id="fim" labelText="Fim" placeholder="dd/mm/aaaa" />', 'datePickerType')] : []),
      ]),
    }),
  props: propTable<DatePickerProps>()([
    { name: 'datePickerType', type: "'simple' | 'single' | 'range'", default: "'simple'", description: 'Com ou sem calendário.' },
    { name: 'dateFormat', type: 'string', default: "'m/d/Y'", description: 'Formato, no padrão do flatpickr.' },
    { name: 'locale', type: 'string | object', default: "'en'", description: 'Idioma do calendário.' },
    { name: 'minDate', type: 'string', default: '—', description: 'Primeira data permitida.' },
    { name: 'maxDate', type: 'string', default: '—', description: 'Última data permitida.' },
    { name: 'onChange', type: '(dates: Date[]) => void', default: '—', description: 'Ao escolher.' },
    { name: 'appendTo', type: 'HTMLElement', default: 'document.body', description: 'Onde o calendário é montado.' },
  ]),
}
export default doc
