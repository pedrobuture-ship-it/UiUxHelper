import {
  Field,
  Tag,
  TagPicker,
  TagPickerControl,
  TagPickerGroup,
  TagPickerInput,
  TagPickerList,
  TagPickerOption,
  type TagPickerProps,
} from '@fluentui/react-components'
import { useState } from 'react'
import { bool, choice } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const people = ['Marina Souza', 'Caio Lima', 'Bia Rocha', 'Davi Melo', 'Lara Nunes']

function People({ size, disabled }: { size: TagPickerProps['size']; disabled?: boolean }) {
  const [selected, setSelected] = useState<string[]>(people.slice(0, 2))
  const available = people.filter((p) => !selected.includes(p))
  return (
    <TagPicker size={size} disabled={disabled} selectedOptions={selected} onOptionSelect={(_, data) => setSelected(data.selectedOptions)}>
      <TagPickerControl>
        <TagPickerGroup aria-label="Pessoas escolhidas">
          {selected.map((p) => (
            <Tag key={p} value={p} shape="rounded">
              {p}
            </Tag>
          ))}
        </TagPickerGroup>
        <TagPickerInput aria-label="Adicionar pessoa" />
      </TagPickerControl>
      <TagPickerList>
        {available.length > 0 ? (
          available.map((p) => (
            <TagPickerOption key={p} value={p}>
              {p}
            </TagPickerOption>
          ))
        ) : (
          <span>Ninguém mais para adicionar.</span>
        )}
      </TagPickerList>
    </TagPicker>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['medium', 'M'], ['large', 'G'], ['extra-large', 'GG']], { hint: 'Clique no campo para abrir a lista; Backspace remove a última tag.' }),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Field className="wide" label="Participantes">
      <People size={values.size as TagPickerProps['size']} disabled={values.disabled as boolean} />
    </Field>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Combina campo e lista para <b>escolher vários itens do sistema</b>, como pessoas ou arquivos; cada escolha
          vira uma tag. Para um item só, use <b>Combobox</b>.
        </>
      }
      sections={[
        {
          title: 'Texto da tag',
          good: { caption: 'O nome que a pessoa reconhece.', node: <div className="row"><Tag shape="rounded">Marina Souza</Tag></div> },
          bad: { caption: 'Um código interno não diz nada.', node: <div className="row"><Tag shape="rounded">usr_8841</Tag></div> },
        },
      ]}
      tips={['Dê um aria-label ao TagPickerInput.', 'Avise que Backspace remove a última tag.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Field', 'Tag', 'TagPicker', 'TagPickerControl', 'TagPickerGroup', 'TagPickerInput', 'TagPickerList', 'TagPickerOption'],
      extraImports: [{ text: "import { useState } from 'react'" }],
      setup: [
        line(`const people = [${people.map((p) => `'${p}'`).join(', ')}]`),
        line('const [selected, setSelected] = useState<string[]>([])'),
        line(''),
      ],
      body: jsx(
        'Field',
        [{ text: 'label="Participantes"' }],
        jsx(
          'TagPicker',
          [
            str('size', v.size, 'medium'),
            flag('disabled', v.disabled),
            { text: 'selectedOptions={selected}' },
            { text: 'onOptionSelect={(_, data) => setSelected(data.selectedOptions)}' },
          ],
          [
            line('<TagPickerControl>'),
            line('  <TagPickerGroup aria-label="Pessoas escolhidas">'),
            line('    {selected.map((p) => <Tag key={p} value={p} shape="rounded">{p}</Tag>)}'),
            line('  </TagPickerGroup>'),
            line('  <TagPickerInput aria-label="Adicionar pessoa" />'),
            line('</TagPickerControl>'),
            line('<TagPickerList>'),
            line('  {people.filter((p) => !selected.includes(p)).map((p) => ('),
            line('    <TagPickerOption key={p} value={p}>{p}</TagPickerOption>'),
            line('  ))}'),
            line('</TagPickerList>'),
          ],
        ),
      ),
    }),

  props: propTable<TagPickerProps>()([
    { name: 'selectedOptions', type: 'string[]', default: '—', description: 'Itens escolhidos.' },
    { name: 'onOptionSelect', type: '(ev, data) => void', default: '—', description: 'Chamado ao escolher ou remover.' },
    { name: 'size', type: "'medium' | 'large' | 'extra-large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Controla a abertura da lista.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Lista junto do campo, sem portal.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
