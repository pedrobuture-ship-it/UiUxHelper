import { useState } from 'react'
import { Button, Label, LabelGroup, MenuToggle, Select, SelectList, SelectOption, TextInputGroup, TextInputGroupMain, TextInputGroupUtilities, type SelectProps } from '@patternfly/react-core'
import { TimesIcon } from '@patternfly/react-icons'
import { line, propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useAppendTo } from '../context'
import { example, lines, state, useStateImport } from '../kit'

const options = ['São Paulo', 'Virgínia', 'Frankfurt', 'Tóquio', 'Sydney']

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const [filter, setFilter] = useState('')
  const appendTo = useAppendTo()
  const multi = values.mode === 'checkbox' || values.mode === 'multiTypeahead'
  const typeahead = values.mode === 'typeahead' || values.mode === 'multiTypeahead'
  const shown = typeahead ? options.filter((o) => o.toLowerCase().includes(filter.toLowerCase())) : options
  const pick = (value: string) => {
    if (multi) setSelected(selected.includes(value) ? selected.filter((s) => s !== value) : [...selected, value])
    else {
      setSelected([value])
      setFilter('')
      setOpen(false)
    }
  }
  return (
    <Select
      isOpen={open}
      selected={multi ? selected : selected[0]}
      onSelect={(_, v) => pick(v as string)}
      onOpenChange={setOpen}
      popperProps={{ appendTo }}
      variant={typeahead ? 'typeahead' : 'default'}
      isScrollable={values.isScrollable as boolean}
      maxMenuHeight={values.isScrollable ? '150px' : undefined}
      toggle={(ref) =>
        typeahead ? (
          <MenuToggle ref={ref} variant="typeahead" isFullWidth isExpanded={open} isDisabled={values.isDisabled as boolean} onClick={() => setOpen(!open)}>
            <TextInputGroup isPlain>
              <TextInputGroupMain
                aria-label="Região"
                placeholder={String(values.placeholder)}
                value={filter || (multi ? '' : (selected[0] ?? ''))}
                onClick={() => setOpen(true)}
                onChange={(_, v) => {
                  setFilter(v)
                  setOpen(true)
                }}
                isExpanded={open}
                role="combobox"
                aria-controls="pf-select-list"
              >
                {multi && (
                  <LabelGroup aria-label="Escolhidas">
                    {selected.map((s) => (
                      <Label key={s} variant="outline" closeBtnAriaLabel={`Remover ${s}`} onClose={() => pick(s)}>
                        {s}
                      </Label>
                    ))}
                  </LabelGroup>
                )}
              </TextInputGroupMain>
              {(selected.length > 0 || filter) && (
                <TextInputGroupUtilities>
                  <Button
                    variant="plain"
                    aria-label="Limpar"
                    icon={<TimesIcon />}
                    onClick={() => {
                      setSelected([])
                      setFilter('')
                    }}
                  />
                </TextInputGroupUtilities>
              )}
            </TextInputGroup>
          </MenuToggle>
        ) : (
          <MenuToggle ref={ref} isFullWidth isExpanded={open} isDisabled={values.isDisabled as boolean} status={values.invalid ? 'danger' : undefined} onClick={() => setOpen(!open)}>
            {multi ? `Regiões (${selected.length})` : (selected[0] ?? String(values.placeholder))}
          </MenuToggle>
        )
      }
    >
      <SelectList id="pf-select-list">
        {shown.map((o) => (
          <SelectOption key={o} value={o} hasCheckbox={values.mode === 'checkbox'} isSelected={selected.includes(o)} description={values.description ? 'Região de exemplo' : undefined}>
            {o}
          </SelectOption>
        ))}
        {!shown.length && <SelectOption isAriaDisabled>Nenhum resultado</SelectOption>}
      </SelectList>
    </Select>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Modo', 'single', [
      ['single', 'Uma', 'Uma escolha numa lista.'],
      ['checkbox', 'Várias', 'Caixas de seleção e contagem no botão.'],
      ['typeahead', 'Digitando', 'Filtra enquanto se digita: listas longas.'],
      ['multiTypeahead', 'Várias digitando', 'As escolhas viram rótulos no campo.'],
    ], { prop: 'variant' }),
    txt('placeholder', 'Texto sem escolha', 'Escolha a região', { prop: false }),
    bool('description', 'Descrições', false, { prop: 'description' }),
    bool('isScrollable', 'Com rolagem', false),
    bool('invalid', 'Erro no botão', false, { prop: 'MenuToggle status', hint: 'Nos modos sem digitação.' }),
    bool('isDisabled', 'Desativado', false),
  ],
  Preview: ({ values }) => (
    <div className="ptf-field">
      <Demo key={String(values.mode)} values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Select é para <b>escolher valores</b> que ficam marcados, em listas com mais de cinco opções. Para disparar
          ações, use Dropdown.
        </>
      }
      sections={[
        {
          title: 'Ou Radio?',
          good: { caption: 'Muitas opções cabem numa lista que abre.', node: <Demo values={{ mode: 'single', placeholder: 'Escolha a região' }} /> },
          bad: { caption: 'Duas opções escondidas num menu: mostre as duas.', node: <MenuToggle>Sim ou não</MenuToggle> },
        },
      ]}
      tips={['Lista longa: permita digitar para filtrar.', 'Dentro de formulários, o FormSelect (nativo) resolve os casos simples.']}
    />
  ),
  code: (v) => {
    const multi = v.mode === 'checkbox' || v.mode === 'multiTypeahead'
    const typeahead = v.mode === 'typeahead' || v.mode === 'multiTypeahead'
    return example({
      imports: ['MenuToggle', 'Select', 'SelectList', 'SelectOption', ...(typeahead ? ['TextInputGroup', 'TextInputGroupMain'] : [])],
      extraImports: [useStateImport],
      setup: [state('open', 'false'), line(multi ? 'const [selected, setSelected] = useState<string[]>([])' : "const [selected, setSelected] = useState('')", 'mode'), line('')],
      body: lines(
        '<Select',
        '  isOpen={open}',
        '  selected={selected}',
        [multi ? '  onSelect={(_, v) => setSelected(selected.includes(v as string) ? selected.filter((s) => s !== v) : [...selected, v as string])}' : '  onSelect={(_, v) => { setSelected(v as string); setOpen(false) }}', 'mode'],
        '  onOpenChange={setOpen}',
        typeahead && ['  variant="typeahead"', 'mode'],
        !!v.isScrollable && ['  isScrollable maxMenuHeight="150px"', 'isScrollable'],
        '  toggle={(ref) => (',
        [`    <MenuToggle ref={ref}${typeahead ? ' variant="typeahead"' : ''} isExpanded={open} onClick={() => setOpen(!open)}${v.isDisabled ? ' isDisabled' : ''}${v.invalid && !typeahead ? ' status="danger"' : ''}>`, v.invalid ? 'invalid' : 'isDisabled'],
        typeahead && ['      <TextInputGroup isPlain><TextInputGroupMain aria-label="Região" /></TextInputGroup>', 'mode'],
        !typeahead && [multi ? '      Regiões ({selected.length})' : `      {selected || ${JSON.stringify(v.placeholder)}}`, 'placeholder'],
        '    </MenuToggle>',
        '  )}',
        '>',
        '  <SelectList>',
        [`    <SelectOption value="São Paulo"${v.mode === 'checkbox' ? " hasCheckbox isSelected={selected.includes('São Paulo')}" : ''}${v.description ? ' description="Região de exemplo"' : ''}>São Paulo</SelectOption>`, v.description ? 'description' : 'mode'],
        '    <SelectOption value="Frankfurt">Frankfurt</SelectOption>',
        '  </SelectList>',
        '</Select>',
      ),
    })
  },
  props: propTable<SelectProps>()([
    { name: 'toggle', type: '(ref) => ReactNode', default: '—', description: 'O botão (MenuToggle).' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto.' },
    { name: 'selected', type: 'any | any[]', default: '—', description: 'Valor ou valores marcados.' },
    { name: 'onSelect', type: '(event, value) => void', default: '—', description: 'Opção clicada.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Fecha ao clicar fora.' },
    { name: 'variant', type: "'default' | 'typeahead'", default: "'default'", description: 'Ajusta o teclado para digitação.' },
    { name: 'isScrollable', type: 'boolean', default: '—', description: 'Menu com rolagem.' },
    { name: 'maxMenuHeight', type: 'string', default: '—', description: 'Altura máxima.' },
    { name: 'popperProps', type: 'PopperOptions', default: '—', description: 'Posição do menu.' },
  ]),
}

export default doc
