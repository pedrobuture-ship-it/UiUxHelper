import { useState } from 'react'
import { Search } from 'baseui/icon'
import { Input, type InputProps } from 'baseui/input'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { fieldSize, validation } from '../controls'
import { example, state, status, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('')
  return (
    <div style={{ width: 300 }}>
      <Input
        aria-label="Destino"
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
        placeholder={String(values.placeholder)}
        size={values.size as InputProps['size']}
        type={String(values.type)}
        startEnhancer={values.start ? () => <Search size={16} /> : undefined}
        clearable={values.clearable as boolean}
        disabled={values.disabled as boolean}
        {...status(values.status)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('placeholder', 'Dica no campo', 'Para onde?'),
    choice('type', 'Tipo', 'text', [['text', 'Texto'], ['password', 'Senha'], ['number', 'Número']]),
    fieldSize,
    validation,
    bool('start', 'Ícone', false, { prop: 'startEnhancer' }),
    bool('clearable', 'Botão de limpar'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Campo de uma linha, para textos curtos. Use dentro de um FormControl para ganhar rótulo e mensagens." tips={['O placeholder não substitui o rótulo.', 'Escolha o type certo: o teclado do celular muda.']} />,
  code: (v) =>
    example({
      from: 'input',
      imports: ['Input'],
      extraImports: [useStateImport, !!v.start && { key: 'start', text: "import { Search } from 'baseui/icon'" }],
      setup: [state('value', "''")],
      body: jsx('Input', [
        { text: 'value={value}' },
        { text: 'onChange={(e) => setValue(e.currentTarget.value)}' },
        str('placeholder', v.placeholder, ''),
        str('type', v.type, 'text'),
        str('size', v.size, 'default'),
        v.status !== 'none' && { key: 'status', text: String(v.status) },
        !!v.start && { key: 'start', text: 'startEnhancer={() => <Search size={16} />}' },
        flag('clearable', v.clearable),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<InputProps>()([
    { name: 'value', type: 'string', default: "''", description: 'Valor.' },
    { name: 'onChange', type: '(evento) => void', default: '—', description: 'Mudança.' },
    { name: 'size', type: 'SIZE', default: "'default'", description: 'Altura.' },
    { name: 'error', type: 'boolean', default: 'false', description: 'Borda de erro.' },
    { name: 'positive', type: 'boolean', default: 'false', description: 'Borda de acerto.' },
    { name: 'startEnhancer', type: 'nó ou função', default: '—', description: 'Antes do texto.' },
    { name: 'endEnhancer', type: 'nó ou função', default: '—', description: 'Depois do texto.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Apaga com um clique.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}
export default doc
