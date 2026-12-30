import { Button, SelectInput, type SelectInputProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines, sizeControl, sizeDoc, statusControl, statusDoc, type Status } from '../kit'

const PEOPLE = ['Ana Lima', 'Bruno Reis', 'Carla Souza', 'Diego Alves']

function Demo({ values: v }: { values: Values }) {
  const multiple = v.multiple as boolean
  const [picked, setPicked] = useState<string[]>(['Ana Lima'])
  const [open, setOpen] = useState(false)
  const toggle = (name: string) => {
    if (!multiple) {
      setPicked([name])
      setOpen(false)
    } else setPicked((all) => (all.includes(name) ? all.filter((n) => n !== name) : [...all, name]))
  }
  return (
    <div className="td-field">
      <SelectInput
        value={multiple ? picked : (picked[0] ?? '')}
        popupVisible={open}
        onPopupVisibleChange={setOpen}
        onTagChange={(next) => setPicked(next.map(String))}
        onClear={() => setPicked([])}
        placeholder="Escolha a pessoa"
        multiple={multiple}
        allowInput={v.allowInput as boolean}
        size={v.size as SelectInputProps['size']}
        status={v.status as Status}
        clearable={v.clearable as boolean}
        borderless={v.borderless as boolean}
        readonly={v.readonly as boolean}
        disabled={v.disabled as boolean}
        panel={
          <div style={{ display: 'grid', gap: 2 }}>
            {PEOPLE.map((name) => (
              <Button key={name} block variant="text" theme={picked.includes(name) ? 'primary' : 'default'} onClick={() => toggle(name)}>
                {name}
              </Button>
            ))}
          </div>
        }
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('multiple', 'Várias escolhas'),
    bool('allowInput', 'Permite digitar', false, { prop: 'allowInput' }),
    sizeControl(),
    statusControl(),
    bool('clearable', 'Botão de limpar'),
    bool('borderless', 'Sem borda'),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.multiple)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>SelectInput é a <b>peça de base dos seletores</b>: uma caixa de entrada com um painel que você mesmo desenha.</>}
      sections={[
        {
          title: 'Só quando o painel é seu',
          good: { caption: 'Um painel próprio, com o que o Select não faz.', node: <div className="td-field"><SelectInput value="Ana Lima" panel={<div style={{ padding: 8 }}>Foto, cargo e agenda de cada pessoa</div>} /></div> },
          bad: { caption: 'Para uma lista comum, o Select já traz teclado, busca e estados.', node: <div className="td-field"><SelectInput value="Sim" panel={<div style={{ padding: 8 }}>Sim<br />Não</div>} /></div> },
        },
      ]}
      tips={['Quem monta o painel cuida de marcar o escolhido e de fechar o balão.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SelectInput', 'Button'],
      extraImports: [line("import { useState } from 'react'")],
      setup: lines(
        [v.multiple ? "const [value, setValue] = useState<string[]>(['Ana Lima'])" : "const [value, setValue] = useState('Ana Lima')", 'multiple'],
        'const [open, setOpen] = useState(false)',
        [v.multiple ? 'const pick = (name: string) => setValue((all) => (all.includes(name) ? all.filter((n) => n !== name) : [...all, name]))' : 'const pick = (name: string) => { setValue(name); setOpen(false) }', 'multiple'],
      ),
      body: jsx('SelectInput', [
        line('value={value}'),
        line('popupVisible={open}'),
        line('onPopupVisibleChange={setOpen}'),
        flag('multiple', v.multiple),
        !!v.multiple && line('onTagChange={(next) => setValue(next.map(String))}', 'multiple'),
        line(v.multiple ? 'onClear={() => setValue([])}' : "onClear={() => setValue('')}", 'multiple'),
        line('placeholder="Escolha a pessoa"'),
        flag('allowInput', v.allowInput),
        str('size', v.size, 'medium'),
        str('status', v.status, 'default'),
        flag('clearable', v.clearable),
        flag('borderless', v.borderless),
        flag('readonly', v.readonly),
        flag('disabled', v.disabled),
        line('panel={'),
        line("  ['Ana Lima', 'Bruno Reis'].map((name) => ("),
        line('    <Button key={name} block variant="text" onClick={() => pick(name)}>{name}</Button>'),
        line('  ))'),
        line('}'),
      ]),
    }),
  props: propTable<SelectInputProps>()([
    { name: 'value', type: 'SelectInputValue', default: '—', description: 'O que aparece na caixa.' },
    { name: 'panel', type: 'TNode', default: '—', description: 'Conteúdo do balão.' },
    { name: 'popupVisible', type: 'boolean', default: '—', description: 'Balão aberto ou não.' },
    { name: 'onPopupVisibleChange', type: '(visible, context) => void', default: '—', description: 'Pediu para abrir ou fechar.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Mostra etiquetas.' },
    { name: 'allowInput', type: 'boolean', default: 'false', description: 'Deixa digitar.' },
    { name: 'onInputChange', type: '(value, context) => void', default: '—', description: 'Digitou.' },
    { name: 'onTagChange', type: '(value, context) => void', default: '—', description: 'Saiu uma etiqueta.' },
    sizeDoc,
    statusDoc,
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Botão para apagar.' },
    { name: 'borderless', type: 'boolean', default: 'false', description: 'Sem borda.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
  ]),
}

export default doc
