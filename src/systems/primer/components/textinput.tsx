import { FormControl, TextInput } from '@primer/react'
import { SearchIcon, XCircleFillIcon } from '@primer/octicons-react'
import { useState, type ComponentProps } from 'react'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

type Props = ComponentProps<typeof TextInput>

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <div style={{ width: 'min(300px, 100%)' }}>
      <FormControl>
        <FormControl.Label>{String(values.label)}</FormControl.Label>
        <TextInput
          block
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={String(values.placeholder)}
          size={values.size as Props['size']}
          leadingVisual={values.icon ? SearchIcon : undefined}
          trailingAction={values.clear ? <TextInput.Action icon={XCircleFillIcon} aria-label="Limpar" onClick={() => setValue('')} /> : undefined}
          loading={values.loading as boolean}
          monospace={values.monospace as boolean}
          validationStatus={values.status === 'nenhum' ? undefined : (values.status as Props['validationStatus'])}
          disabled={values.disabled as boolean}
        />
      </FormControl>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Nome do repositório', { prop: false }),
    txt('placeholder', 'Placeholder', 'meu-projeto'),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    choice('status', 'Validação', 'nenhum', [['nenhum', 'Nenhuma'], ['success', 'Sucesso'], ['error', 'Erro']], { prop: 'validationStatus' }),
    bool('icon', 'Ícone antes', false, { prop: 'leadingVisual' }),
    bool('clear', 'Botão de limpar', false, { prop: 'trailingAction' }),
    bool('loading', 'Carregando'),
    bool('monospace', 'Monoespaçado'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro="Uma linha de texto. Vive dentro de um FormControl, que liga rótulo, legenda e erro ao campo."
      tips={['Rótulo curto, em caixa de frase, sem dois-pontos.', 'Placeholder não substitui o rótulo: ele some ao digitar.', 'Dê à largura uma pista do tamanho esperado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['FormControl', 'TextInput'],
      extraImports: [icons('icon', v.icon, 'SearchIcon'), icons('clear', v.clear, 'XCircleFillIcon')],
      body: jsx('FormControl', [], [
        line(`<FormControl.Label>${text('label', v.label).text}</FormControl.Label>`, 'label'),
        ...jsx('TextInput', [
          str('placeholder', v.placeholder, ''), str('size', v.size, 'medium'), str('status', v.status, 'nenhum', 'validationStatus'),
          !!v.icon && { key: 'icon', text: 'leadingVisual={SearchIcon}' },
          !!v.clear && { key: 'clear', text: 'trailingAction={<TextInput.Action icon={XCircleFillIcon} aria-label="Limpar" />}' },
          flag('loading', v.loading), flag('monospace', v.monospace), flag('disabled', v.disabled),
        ]),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Altura.' },
    { name: 'validationStatus', type: "'error' | 'success'", default: '—', description: 'Cor da borda.' },
    { name: 'leadingVisual', type: 'ícone ou texto', default: '—', description: 'Dentro do campo, antes.' },
    { name: 'trailingVisual', type: 'ícone ou texto', default: '—', description: 'Dentro do campo, depois.' },
    { name: 'trailingAction', type: 'TextInput.Action', default: '—', description: 'Botão no fim do campo.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Spinner dentro do campo.' },
    { name: 'characterLimit', type: 'number', default: '—', description: 'Contador de caracteres.' },
    { name: 'monospace', type: 'boolean', default: 'false', description: 'Para código e chaves.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
