import { useState } from 'react'
import { FormSelect, FormSelectOption, FormSelectOptionGroup, type FormSelectProps } from '@patternfly/react-core'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  const options = (
    <>
      <FormSelectOption value="sp" label="São Paulo" />
      <FormSelectOption value="rj" label="Rio de Janeiro" />
    </>
  )
  return (
    <FormSelect aria-label="Cidade" value={value} validated={values.validated as FormSelectProps['validated']} isDisabled={values.isDisabled as boolean} onChange={(_, v) => setValue(v)}>
      <FormSelectOption value="" label="Escolha a cidade" isPlaceholder />
      {values.grouped ? (
        <>
          <FormSelectOptionGroup label="Sudeste">{options}</FormSelectOptionGroup>
          <FormSelectOptionGroup label="Sul">
            <FormSelectOption value="pa" label="Porto Alegre" />
          </FormSelectOptionGroup>
        </>
      ) : (
        options
      )}
    </FormSelect>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('grouped', 'Grupos', false, { prop: 'FormSelectOptionGroup' }),
    choice('validated', 'Validação', 'default', [['default', 'Normal'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ptf-field">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Form select é a <b>lista nativa do navegador</b> com o estilo do PatternFly: simples, acessível e boa no
          celular.
        </>
      }
      sections={[
        {
          title: 'Qual lista',
          good: { caption: 'Escolha simples num formulário.', node: <Demo values={{ validated: 'default' }} /> },
          bad: { caption: 'Busca, várias escolhas ou descrições pedem o Select.', node: <select multiple aria-label="Cidades"><option>São Paulo</option><option>Porto Alegre</option></select> },
        },
      ]}
      tips={['Use uma primeira opção com isPlaceholder para pedir a escolha.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormSelect', 'FormSelectOption', ...(v.grouped ? ['FormSelectOptionGroup'] : [])],
      extraImports: [useStateImport],
      setup: [line("const [value, setValue] = useState('')"), line('')],
      body: jsx(
        'FormSelect',
        [{ text: 'aria-label="Cidade"' }, { text: 'value={value}' }, str('validated', v.validated, 'default'), flag('isDisabled', v.isDisabled), { text: 'onChange={(_, v) => setValue(v)}' }],
        [
          line('<FormSelectOption value="" label="Escolha a cidade" isPlaceholder />'),
          ...(v.grouped ? [line('<FormSelectOptionGroup label="Sudeste">', 'grouped'), line('  <FormSelectOption value="sp" label="São Paulo" />'), line('</FormSelectOptionGroup>', 'grouped')] : [line('<FormSelectOption value="sp" label="São Paulo" />')]),
        ],
      ),
    }),
  props: propTable<FormSelectProps>()([
    { name: 'value', type: 'any', default: '—', description: 'Opção escolhida.' },
    { name: 'onChange', type: '(event, value) => void', default: '—', description: 'Ao escolher.' },
    { name: 'validated', type: "'default' | 'success' | 'warning' | 'error'", default: "'default'", description: 'Validação.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'isRequired', type: 'boolean', default: 'false', description: 'Obrigatório.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome quando não há rótulo.' },
  ]),
}

export default doc
