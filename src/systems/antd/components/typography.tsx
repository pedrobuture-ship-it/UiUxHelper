import { Typography, type GetProps } from 'antd'
import { useState } from 'react'
import { flag, jsx, line, num, propTable, str, text } from '../../code'
import { bool, choice, range, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const { Title, Text, Paragraph } = Typography
type TextProps = GetProps<typeof Text>

const flags = ['strong', 'italic', 'underline', 'delete', 'mark', 'code', 'keyboard', 'disabled'] as const
const only = (v: Values, name: (typeof flags)[number]) => {
  // Negrito e tecla não valem em títulos; tecla também não em parágrafos.
  if (v.element === 'Title') return name !== 'strong' && name !== 'keyboard' && (v[name] as boolean)
  if (v.element === 'Paragraph') return name !== 'keyboard' && (v[name] as boolean)
  return v[name] as boolean
}

function Demo({ values: v }: { values: Values }) {
  const [value, setValue] = useState<string>()
  const content = value ?? String(v.text)
  const Element = (v.element === 'Title' ? Title : v.element === 'Paragraph' ? Paragraph : Text) as typeof Title
  const rows = Number(v.rows)
  return (
    <div className="an-wide">
      <Element
        {...(v.element === 'Title' ? { level: Number(v.level) as 1 } : {})}
        {...(Object.fromEntries(flags.map((f) => [f, only(v, f)])) as object)}
        type={(v.type || undefined) as TextProps['type']}
        copyable={v.copyable ? { tooltips: ['Copiar', 'Copiado'] } : false}
        editable={v.editable ? { onChange: setValue, tooltip: 'Editar' } : false}
        ellipsis={!rows ? false : v.element === 'Text' ? true : { rows, expandable: true, symbol: 'ver mais' }}
        style={v.element === 'Text' && rows ? { width: 220 } : undefined}
      >
        {content}
      </Element>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice(
      'element',
      'Elemento',
      'Paragraph',
      [
        ['Title', 'Título'],
        ['Paragraph', 'Parágrafo'],
        ['Text', 'Trecho'],
      ],
      { prop: 'componente', hint: 'Typography.Title, Typography.Paragraph ou Typography.Text.' },
    ),
    txt('text', 'Texto', 'O relatório mensal reúne vendas, devoluções e o saldo de cada filial, e é fechado no quinto dia útil do mês seguinte.', {
      prop: 'children',
    }),
    range('level', 'Nível do título', 2, [1, 5, 1], { hint: 'De h1 a h5. Só no título.' }),
    select('type', 'Sentido', '', [
      ['', 'Normal'],
      ['secondary', 'Secundário', 'Informação de apoio.'],
      ['success', 'Sucesso'],
      ['warning', 'Alerta'],
      ['danger', 'Erro'],
    ]),
    range('rows', 'Cortar em linhas', 0, [0, 3, 1], { prop: 'ellipsis', hint: '0 não corta. No trecho, corta em uma linha.' }),
    bool('copyable', 'Copiável'),
    bool('editable', 'Editável'),
    bool('strong', 'Negrito', false, { hint: 'Parágrafo e trecho.' }),
    bool('italic', 'Itálico'),
    bool('underline', 'Sublinhado'),
    bool('delete', 'Riscado'),
    bool('mark', 'Marca-texto'),
    bool('code', 'Código'),
    bool('keyboard', 'Tecla', false, { hint: 'Só no trecho.' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={`${values.element}-${values.text}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Typography dá ao texto a escala e as cores do tema: títulos, parágrafos e trechos, com cópia, edição e corte com
          reticências já prontos.
        </>
      }
      sections={[
        {
          title: 'Hierarquia',
          good: {
            caption: 'Um título e o texto de apoio em tom mais fraco.',
            node: (
              <div className="stack">
                <Title level={4} style={{ margin: 0 }}>
                  Faturas
                </Title>
                <Text type="secondary">Atualizadas todo dia às 6h.</Text>
              </div>
            ),
          },
          bad: {
            caption: 'Tudo em destaque: nada se destaca.',
            node: (
              <div className="stack">
                <Text strong mark underline>
                  Faturas
                </Text>
                <Text strong type="danger">
                  Atualizadas todo dia às 6h.
                </Text>
              </div>
            ),
          },
        },
      ]}
      tips={['Cor de erro e de alerta não basta sozinha: escreva o que houve.', 'Ao cortar um texto, ofereça como ler o resto.']}
    />
  ),
  code: (v) => {
    const name = String(v.element)
    const rows = Number(v.rows)
    const editable = !!v.editable
    return example({
      imports: ['Typography'],
      extraImports: [editable && line("import { useState } from 'react'")],
      setup: [...(editable ? lines(`const [text, setText] = useState(${JSON.stringify(v.text)})`, '') : [])],
      body: jsx(
        `Typography.${name}`,
        [
          name === 'Title' && num('level', v.level, 1),
          str('type', v.type, ''),
          !!rows && { key: 'rows', text: name === 'Text' ? 'ellipsis' : `ellipsis={{ rows: ${rows}, expandable: true, symbol: 'ver mais' }}` },
          name === 'Text' && !!rows && { key: 'rows', text: 'style={{ width: 220 }}' },
          !!v.copyable && { key: 'copyable', text: "copyable={{ tooltips: ['Copiar', 'Copiado'] }}" },
          editable && { key: 'editable', text: "editable={{ onChange: setText, tooltip: 'Editar' }}" },
          ...flags.map((f) => flag(f, only(v, f))),
        ],
        [editable ? line('{text}', 'text') : text('text', v.text)],
      ),
    })
  },
  props: propTable<TextProps>()([
    { name: 'type', type: "'secondary' | 'success' | 'warning' | 'danger'", default: '—', description: 'Sentido do texto, pela cor.' },
    { name: 'ellipsis', type: 'boolean | { rows, expandable, symbol, tooltip }', default: 'false', description: 'Corta o que não cabe.' },
    { name: 'copyable', type: 'boolean | { text, tooltips, onCopy }', default: 'false', description: 'Botão de copiar.' },
    { name: 'editable', type: 'boolean | { onChange, maxLength, tooltip }', default: 'false', description: 'Edição no próprio lugar.' },
    { name: 'strong', type: 'boolean', default: 'false', description: 'Negrito.' },
    { name: 'italic', type: 'boolean', default: 'false', description: 'Itálico.' },
    { name: 'underline', type: 'boolean', default: 'false', description: 'Sublinhado.' },
    { name: 'delete', type: 'boolean', default: 'false', description: 'Riscado.' },
    { name: 'mark', type: 'boolean', default: 'false', description: 'Marca-texto.' },
    { name: 'code', type: 'boolean', default: 'false', description: 'Fonte de código.' },
    { name: 'keyboard', type: 'boolean', default: 'false', description: 'Aparência de tecla (Text).' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Aparência de desativado.' },
  ]),
}

export default doc
