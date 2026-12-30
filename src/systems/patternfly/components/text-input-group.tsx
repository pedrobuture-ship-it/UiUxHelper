import { useState } from 'react'
import { Button, Label, LabelGroup, TextInputGroup, TextInputGroupMain, TextInputGroupUtilities, type TextInputGroupProps } from '@patternfly/react-core'
import { SearchIcon, TimesIcon } from '@patternfly/react-icons'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example, icons, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  const [labels, setLabels] = useState(['api', 'web'])
  return (
    <TextInputGroup isPlain={values.isPlain as boolean} isDisabled={values.isDisabled as boolean} validated={values.validated as TextInputGroupProps['validated']}>
      <TextInputGroupMain
        aria-label="Filtrar por rótulo"
        icon={values.icon ? <SearchIcon /> : undefined}
        placeholder={String(values.placeholder)}
        value={value}
        onChange={(_, v) => setValue(v)}
        inputProps={{
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key !== 'Enter' || !value || labels.includes(value)) return
            setLabels([...labels, value])
            setValue('')
          },
        }}
      >
        {!!values.labels && (
          <LabelGroup aria-label="Filtros digitados">
            {labels.map((l) => (
              <Label key={l} variant="outline" closeBtnAriaLabel={`Remover ${l}`} onClose={() => setLabels(labels.filter((x) => x !== l))}>
                {l}
              </Label>
            ))}
          </LabelGroup>
        )}
      </TextInputGroupMain>
      {!!values.clear && !!value && (
        <TextInputGroupUtilities>
          <Button variant="plain" aria-label="Limpar" icon={<TimesIcon />} onClick={() => setValue('')} />
        </TextInputGroupUtilities>
      )}
    </TextInputGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Texto de exemplo', 'Digite e aperte Enter'),
    bool('icon', 'Ícone', true, { prop: 'icon' }),
    bool('labels', 'Rótulos dentro', true, { prop: 'LabelGroup' }),
    bool('clear', 'Botão de limpar', true, { prop: 'TextInputGroupUtilities', hint: 'Aparece quando há texto.' }),
    choice('validated', 'Validação', 'default', [['default', 'Normal'], ['warning', 'Alerta'], ['error', 'Erro']]),
    bool('isPlain', 'Sem borda'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Text input group monta <b>campos compostos</b>: ícone que diz para que serve, rótulos dentro do campo e botão
          de limpar. É a base da busca e do autocompletar.
        </>
      }
      sections={[
        {
          title: 'Quando compor',
          good: { caption: 'Filtro que junta vários valores visíveis.', node: <Demo values={{ icon: true, labels: true, placeholder: '' }} /> },
          bad: { caption: 'Para um texto simples, o Text input basta.', node: <Demo values={{ icon: false, labels: false, placeholder: 'Nome' }} /> },
        },
      ]}
      tips={['Para buscar, prefira o Search input, que já traz botões e contagem.', 'O ícone não substitui o aria-label.']}
    />
  ),
  code: (v) =>
    example({
      imports: [...(v.clear ? ['Button'] : []), ...(v.labels ? ['Label', 'LabelGroup'] : []), 'TextInputGroup', 'TextInputGroupMain', ...(v.clear ? ['TextInputGroupUtilities'] : [])],
      extraImports: [useStateImport, icons(!!v.icon && 'SearchIcon', !!v.clear && 'TimesIcon')],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: jsx(
        'TextInputGroup',
        [str('validated', v.validated, 'default'), flag('isPlain', v.isPlain), flag('isDisabled', v.isDisabled)],
        [
          line(`<TextInputGroupMain${v.icon ? ' icon={<SearchIcon />}' : ''} value={value} onChange={(_, v) => setValue(v)}`, 'icon'),
          line(`  aria-label="Filtrar" placeholder=${attr(v.placeholder)}${v.labels ? '>' : ' />'}`, 'placeholder'),
          ...(v.labels ? [line('  <LabelGroup aria-label="Filtros digitados">', 'labels'), line('    <Label variant="outline">api</Label>', 'labels'), line('  </LabelGroup>', 'labels'), line('</TextInputGroupMain>', 'labels')] : []),
          ...(v.clear
            ? [line('<TextInputGroupUtilities>', 'clear'), line('  <Button variant="plain" aria-label="Limpar" icon={<TimesIcon />} onClick={() => setValue(\'\')} />', 'clear'), line('</TextInputGroupUtilities>', 'clear')]
            : []),
        ],
      ),
    }),
  props: propTable<TextInputGroupProps>()([
    { name: 'validated', type: "'default' | 'success' | 'warning' | 'error'", default: '—', description: 'Validação.' },
    { name: 'isPlain', type: 'boolean', default: 'false', description: 'Sem borda.' },
    { name: 'isDisabled', type: 'boolean', default: '—', description: 'Desativa.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'TextInputGroupMain (icon, value, onChange, hint) e TextInputGroupUtilities.' },
  ]),
}

export default doc
