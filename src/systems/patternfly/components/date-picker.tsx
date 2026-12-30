import { DatePicker, Flex, TimePicker, type DatePickerProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, raw } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { formatDate, parseDate } from '../dates'
import { example } from '../kit'

const ptBR: Partial<DatePickerProps> = {
  locale: 'pt-BR',
  dateFormat: formatDate,
  dateParse: parseDate,
  placeholder: 'DD/MM/AAAA',
  invalidFormatText: 'Use o formato DD/MM/AAAA.',
  buttonAriaLabel: 'Abrir calendário',
}

const notPast = (date: Date) => (date < new Date(new Date().toDateString()) ? 'Escolha hoje ou uma data futura.' : '')

const Demo = ({ values }: { values: Values }) => {
  const picker = (label: string) => (
    <DatePicker {...ptBR} aria-label={label} isDisabled={values.isDisabled as boolean} weekStart={values.weekStart === '1' ? 1 : 0} helperText={values.helper ? 'Ex.: 31/12/2030' : undefined} validators={values.future ? [notPast] : undefined} />
  )
  if (values.mode === 'range')
    return (
      <Flex alignItems={{ default: 'alignItemsFlexStart' }} spaceItems={{ default: 'spaceItemsSm' }}>
        {picker('Data inicial')}
        <span style={{ paddingTop: 6 }}>até</span>
        {picker('Data final')}
      </Flex>
    )
  if (values.mode === 'time')
    return (
      <Flex alignItems={{ default: 'alignItemsFlexStart' }} spaceItems={{ default: 'spaceItemsSm' }}>
        {picker('Data')}
        <TimePicker aria-label="Horário" is24Hour placeholder="hh:mm" invalidFormatErrorMessage="Use o formato hh:mm." width="140px" />
      </Flex>
    )
  return picker('Data')
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Uso', 'single', [['single', 'Uma data'], ['range', 'Período', 'Dois campos, do começo ao fim.'], ['time', 'Data e hora', 'Junto de um Time picker.']], { prop: false }),
    choice('weekStart', 'Semana começa', '0', [['0', 'Domingo'], ['1', 'Segunda']], { prop: 'weekStart' }),
    bool('future', 'Só datas futuras', false, { prop: 'validators' }),
    bool('helper', 'Texto de ajuda', false, { prop: 'helperText' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div style={{ minHeight: 340, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Date picker aceita a data <b>digitada ou escolhida no calendário</b>. Sempre mostre o formato esperado.
        </>
      }
      sections={[
        {
          title: 'Formato',
          good: { caption: 'O campo diz o formato antes de qualquer digitação.', node: <Demo values={{ mode: 'single' }} /> },
          bad: { caption: 'Sem formato, "03/04" vira dúvida.', node: <input aria-label="Data" /> },
        },
      ]}
      tips={['Período: a data inicial fica à esquerda (ou em cima).', 'Para o dia inteiro, uma caixa “O dia todo” pode desativar o horário.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['DatePicker', ...(v.mode === 'time' ? ['TimePicker'] : [])],
      setup: [
        line("const format = (date: Date) => date.toLocaleDateString('pt-BR')"),
        line("const parse = (text: string) => new Date(text.split('/').reverse().join('-') + 'T00:00:00')"),
        line(''),
      ],
      body: [
        ...(v.mode === 'single' ? [] : [line('<>')]),
        ...jsx('DatePicker', [
          { text: 'aria-label="Data"' },
          { text: 'locale="pt-BR" placeholder="DD/MM/AAAA"' },
          { text: 'dateFormat={format} dateParse={parse}' },
          raw('weekStart', v.weekStart === '1', 'weekStart={1}'),
          raw('future', v.future, "validators={[(date) => (date < new Date() ? 'Escolha uma data futura.' : '')]}"),
          raw('helper', v.helper, 'helperText="Ex.: 31/12/2030"'),
          flag('isDisabled', v.isDisabled),
        ]),
        ...(v.mode === 'range' ? [line('até', 'mode'), line('<DatePicker aria-label="Data final" dateFormat={format} dateParse={parse} />', 'mode'), line('</>')] : []),
        ...(v.mode === 'time' ? [line('<TimePicker aria-label="Horário" is24Hour />', 'mode'), line('</>')] : []),
      ],
    }),
  props: propTable<DatePickerProps>()([
    { name: 'value', type: 'string', default: "''", description: 'Texto da data.' },
    { name: 'onChange', type: '(event, value, date?) => void', default: '—', description: 'Ao digitar ou escolher.' },
    { name: 'dateFormat', type: '(date) => string', default: 'AAAA-MM-DD', description: 'Como escrever a data.' },
    { name: 'dateParse', type: '(text) => Date', default: 'AAAA-MM-DD', description: 'Como ler o que foi digitado.' },
    { name: 'locale', type: 'string', default: 'do navegador', description: 'Idioma do calendário.' },
    { name: 'validators', type: '((date) => string)[]', default: '—', description: 'Regras; devolvem a mensagem de erro.' },
    { name: 'weekStart', type: '0 | 1 | … | 6', default: '0', description: 'Primeiro dia da semana.' },
    { name: 'helperText', type: 'ReactNode', default: '—', description: 'Ajuda abaixo do campo.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'appendTo', type: "HTMLElement | () => HTMLElement | 'inline'", default: "'inline'", description: 'Onde o calendário é montado.' },
  ]),
}

export default doc
