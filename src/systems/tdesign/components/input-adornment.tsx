import { Button, Input, InputAdornment, Select, type InputAdornmentProps } from 'tdesign-react'
import { SearchIcon } from 'tdesign-icons-react'
import { jsx, line, propTable, raw } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const PROTOCOLS = [
  { label: 'https://', value: 'https' },
  { label: 'http://', value: 'http' },
]

const before = (kind: string) =>
  kind === 'text' ? 'https://' : kind === 'select' ? <Select aria-label="Protocolo" options={PROTOCOLS} defaultValue="https" autoWidth /> : undefined
const after = (kind: string) =>
  kind === 'text' ? '.com.br' : kind === 'button' ? <Button icon={<SearchIcon />} aria-label="Buscar" /> : undefined

const Demo = ({ values: v }: { values: Values }) => (
  <div className="td-field">
    <InputAdornment prepend={before(String(v.prepend))} append={after(String(v.append))}>
      <Input defaultValue="exemplo" aria-label="Endereço do site" disabled={v.disabled as boolean} />
    </InputAdornment>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    choice('prepend', 'Antes', 'text', [['none', 'Nada'], ['text', 'Texto'], ['select', 'Seletor']], { prop: 'prepend' }),
    choice('append', 'Depois', 'text', [['none', 'Nada'], ['text', 'Texto'], ['button', 'Botão']], { prop: 'append' }),
    bool('disabled', 'Campo desativado', false, { prop: false }),
  ],
  Preview: ({ values }) => <Demo key={`${values.prepend}-${values.append}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>InputAdornment <b>cola um texto, um seletor ou um botão</b> antes ou depois de um campo.</>}
      sections={[
        {
          title: 'O que é fixo fica fora',
          good: { caption: 'A pessoa digita só a parte que muda.', node: <div className="td-field"><InputAdornment prepend="R$"><Input defaultValue="120,00" aria-label="Valor" /></InputAdornment></div> },
          bad: { caption: 'Pedir para digitar o "R$" abre espaço para erro.', node: <div className="td-field"><Input placeholder="Digite o valor com R$" /></div> },
        },
      ]}
      tips={['Para ícone ou sufixo discreto dentro da caixa, basta o próprio Input.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['InputAdornment', 'Input', ...(v.prepend === 'select' ? ['Select'] : []), ...(v.append === 'button' ? ['Button'] : [])],
      extraImports: [icons(v.append === 'button' && 'SearchIcon')],
      body: jsx(
        'InputAdornment',
        [
          raw('prepend', v.prepend === 'text', 'prepend="https://"'),
          raw('prepend', v.prepend === 'select', "prepend={<Select aria-label=\"Protocolo\" autoWidth defaultValue=\"https\" options={[{ label: 'https://', value: 'https' }, { label: 'http://', value: 'http' }]} />}"),
          raw('append', v.append === 'text', 'append=".com.br"'),
          raw('append', v.append === 'button', 'append={<Button icon={<SearchIcon />} aria-label="Buscar" />}'),
        ],
        [line(`<Input defaultValue="exemplo" aria-label="Endereço do site"${v.disabled ? ' disabled' : ''} />`, 'disabled')],
      ),
    }),
  props: propTable<InputAdornmentProps>()([
    { name: 'prepend', type: 'TNode', default: '—', description: 'Antes do campo.' },
    { name: 'append', type: 'TNode', default: '—', description: 'Depois do campo.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O campo.' },
  ]),
}

export default doc
