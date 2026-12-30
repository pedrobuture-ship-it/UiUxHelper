import { Combobox, Field, Option, type ComboboxProps } from '@fluentui/react-components'
import { useState } from 'react'
import { bool, choice, PMG, txt, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const cities = ['Ponta Grossa', 'Curitiba', 'Castro', 'Carambeí', 'Londrina', 'Maringá', 'Guarapuava']

const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

function Cities(props: ComboboxProps) {
  const [query, setQuery] = useState('')
  return (
    <Combobox {...props} onChange={(e) => setQuery(e.target.value)} onOptionSelect={() => setQuery('')}>
      {cities
        .filter((c) => normalize(c).includes(normalize(query)))
        .map((c) => (
          <Option key={c}>{c}</Option>
        ))}
    </Combobox>
  )
}

const toProps = (v: Values): ComboboxProps => ({
  appearance: v.appearance as ComboboxProps['appearance'],
  size: v.size as ComboboxProps['size'],
  placeholder: String(v.placeholder) || undefined,
  multiselect: v.multiselect as boolean,
  freeform: v.freeform as boolean,
  clearable: v.clearable as boolean,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'outline', {
      outline: 'O padrão.',
      underline: 'Só a linha de baixo.',
      'filled-darker': 'Fundo mais escuro.',
      'filled-lighter': 'Fundo mais claro.',
    }),
    txt('placeholder', 'Placeholder', 'Digite a cidade'),
    bool('freeform', 'Aceita texto livre', false, { hint: 'Permite uma resposta que não está na lista.' }),
    bool('multiselect', 'Várias opções'),
    bool('clearable', 'Botão de limpar', true),
    choice('size', 'Tamanho', 'medium', PMG),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Field className="wide" label="Cidade">
      <Cities key={`${values.multiselect}-${values.freeform}`} {...toProps(values)} />
    </Field>
  ),
  Sample: ({ option }) => <Combobox appearance={option as ComboboxProps['appearance']} size="small" aria-label={option} style={{ minWidth: 80, width: 90 }} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para <b>listas muito longas</b>, em que digitar filtra, ou quando vale uma resposta livre. Para listas
          curtas e fechadas, <b>Dropdown</b> ou <b>Select</b>.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'O rótulo nomeia, o placeholder orienta.', node: <Field label="Cidade"><Combobox placeholder="Digite para filtrar" /></Field> },
          bad: { caption: 'Sem rótulo, o nome some ao preencher.', node: <Combobox aria-label="Cidade" placeholder="Cidade" /> },
        },
      ]}
      tips={['Se "nenhuma" é resposta possível, inclua como opção.', 'Em multisseleção, mostre as escolhas como tags.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Combobox', 'Field', 'Option'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [
        line(`const cities = [${cities.map((c) => `'${c}'`).join(', ')}]`),
        line("const [query, setQuery] = useState('')"),
        line('const matches = cities.filter((c) => c.toLowerCase().includes(query.toLowerCase()))'),
        line(''),
      ],
      body: jsx(
        'Field',
        [{ text: 'label="Cidade"' }],
        jsx(
          'Combobox',
          [
            str('appearance', v.appearance, 'outline'),
            str('placeholder', v.placeholder, ''),
            flag('freeform', v.freeform),
            flag('multiselect', v.multiselect),
            flag('clearable', v.clearable),
            str('size', v.size, 'medium'),
            flag('disabled', v.disabled),
            { text: 'onChange={(e) => setQuery(e.target.value)}' },
            { text: "onOptionSelect={() => setQuery('')}" },
          ],
          [line('{matches.map((c) => <Option key={c}>{c}</Option>)}')],
        ),
      ),
    }),

  props: propTable<ComboboxProps>()([
    { name: 'freeform', type: 'boolean', default: 'false', description: 'Aceita valores fora da lista.' },
    { name: 'multiselect', type: 'boolean', default: 'false', description: 'Permite várias escolhas.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para limpar (sem multisseleção).' },
    { name: 'appearance', type: "'outline' | 'underline' | 'filled-darker' | 'filled-lighter'", default: "'outline'", description: 'Estilo visual.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Dica.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'onOptionSelect', type: '(ev, data) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
