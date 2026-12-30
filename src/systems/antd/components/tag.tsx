import { CheckCircleOutlined } from '@ant-design/icons'
import { Tag, type TagProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [closed, setClosed] = useState(false)
  const [chosen, setChosen] = useState<string[]>(['Frete'])
  if (v.mode === 'check') {
    return <Tag.CheckableTagGroup multiple disabled={v.disabled as boolean} options={['Frete', 'Troca', 'Nota', 'Pix']} value={chosen} onChange={(value) => setChosen(value as string[])} />
  }
  return (
    <span className="row">
      {!closed && (
        <Tag
          variant={v.variant as TagProps['variant']}
          color={(v.color as string) || undefined}
          icon={v.icon ? <CheckCircleOutlined /> : undefined}
          closable={v.closable ? { 'aria-label': 'Remover' } : false}
          disabled={v.disabled as boolean}
          onClose={() => setClosed(true)}
        >
          {String(v.text)}
        </Tag>
      )}
      {closed && <button type="button" onClick={() => setClosed(false)}>Trazer de volta</button>}
    </span>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Formato', 'tag', [['tag', 'Etiqueta'], ['check', 'Marcáveis', 'Filtros que ligam e desligam.']], { prop: 'componente' }),
    txt('text', 'Texto', 'Entregue', { prop: 'children' }),
    select('color', 'Cor', 'success', [['', 'Neutra'], ['success', 'Sucesso'], ['processing', 'Em andamento'], ['warning', 'Alerta'], ['error', 'Erro'], ['magenta', 'Magenta'], ['cyan', 'Ciano'], ['purple', 'Roxo']]),
    choice('variant', 'Variante', 'filled', [['filled', 'Preenchida'], ['solid', 'Sólida'], ['outlined', 'Contorno']]),
    bool('icon', 'Ícone'),
    bool('closable', 'Removível'),
    bool('disabled', 'Desativada'),
  ],
  Preview: ({ values }) => <Demo key={`${values.closable}`} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Rótulo pequeno para classificar: situação, categoria ou atributo.</>}
      sections={[
        {
          title: 'Cor com sentido',
          good: {
            caption: 'A mesma cor para a mesma situação, sempre com texto.',
            node: (
              <span className="row">
                <Tag color="success">Pago</Tag>
                <Tag color="error">Atrasado</Tag>
              </span>
            ),
          },
          bad: {
            caption: 'Arco-íris sem critério.',
            node: (
              <span className="row">
                <Tag color="magenta">Pago</Tag>
                <Tag color="cyan">Pago</Tag>
                <Tag color="purple">Pago</Tag>
              </span>
            ),
          },
        },
      ]}
      tips={['Tag informa; para disparar uma ação, use Button.', 'Ao remover, dê um jeito de desfazer quando for importante.']}
    />
  ),
  code: (v) => {
    if (v.mode === 'check') {
      return example({
        imports: ['Tag'],
        body: jsx('Tag.CheckableTagGroup', [{ key: 'mode', text: 'multiple' }, flag('disabled', v.disabled), line("options={['Frete', 'Troca', 'Nota', 'Pix']}"), line("defaultValue={['Frete']}")]),
      })
    }
    return example({
      imports: ['Tag'],
      extraImports: [v.icon ? icons('CheckCircleOutlined') : false],
      body: jsx(
        'Tag',
        [str('color', v.color, ''), str('variant', v.variant, 'filled'), !!v.icon && { key: 'icon', text: 'icon={<CheckCircleOutlined />}' }, !!v.closable && { key: 'closable', text: "closable={{ 'aria-label': 'Remover' }}" }, flag('disabled', v.disabled)],
        lines([String(v.text).replace(/[<>{}&]/g, ''), 'text']),
      ),
    })
  },
  props: propTable<TagProps>()([
    { name: 'color', type: 'string', default: '—', description: 'Situação, cor predefinida ou código.' },
    { name: 'variant', type: "'filled' | 'solid' | 'outlined'", default: "'filled'", description: 'Aparência.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone.' },
    { name: 'closable', type: 'boolean | objeto', default: 'false', description: 'Botão de remover.' },
    { name: 'onClose', type: '(e) => void', default: '—', description: 'Pediu para remover.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativada.' },
    { name: 'href', type: 'string', default: '—', description: 'Vira link.' },
  ]),
}

export default doc
