import { useState } from 'react'
import { Label, LabelGroup, type LabelProps } from '@patternfly/react-core'
import { CubeIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { attr, example, icons, lines } from '../kit'

const colors = { blue: 'Azul', teal: 'Verde-água', green: 'Verde', orange: 'Laranja', orangered: 'Vermelho-alaranjado', red: 'Vermelho', purple: 'Roxo', yellow: 'Amarelo', grey: 'Cinza' }
const statuses = ['success', 'warning', 'danger', 'info', 'custom']

function Demo({ values }: { values: Values }) {
  const [closed, setClosed] = useState(false)
  const [editable, setEditable] = useState(String(values.text))
  const status = values.status !== 'none' ? (values.status as LabelProps['status']) : undefined
  const label = (text: string, key?: string) => (
    <Label
      key={key}
      color={status ? undefined : (values.color as LabelProps['color'])}
      status={status}
      variant={values.variant as LabelProps['variant']}
      isCompact={values.isCompact as boolean}
      isDisabled={values.isDisabled as boolean}
      icon={values.icon && !status ? <CubeIcon /> : undefined}
      onClose={values.closable ? () => setClosed(true) : undefined}
      closeBtnAriaLabel={`Remover ${text}`}
      href={values.link ? '#rotulo' : undefined}
      isEditable={values.isEditable as boolean}
      onEditComplete={(_, t) => setEditable(t)}
      textMaxWidth="16ch"
    >
      {text}
    </Label>
  )
  if (closed)
    return (
      <Label variant="add" onClick={() => setClosed(false)}>
        Trazer de volta
      </Label>
    )
  return (
    <NoNavigation>
      {values.group ? (
        <LabelGroup categoryName="Ambiente" numLabels={2} collapsedText="mais ${remaining}" expandedText="Mostrar menos">
          {[editable, 'Homologação', 'Teste'].map((t) => label(t, t))}
        </LabelGroup>
      ) : (
        label(editable)
      )}
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('text', 'Texto', 'Produção'),
    variant('color', 'Cor', 'blue', colors, { prop: 'color' }),
    choice('status', 'Estado', 'none', [['none', 'Nenhum'], ['success', 'Sucesso'], ['warning', 'Atenção'], ['danger', 'Perigo'], ['info', 'Informação'], ['custom', 'Próprio']], { prop: 'status', hint: 'O estado troca a cor e traz um ícone.' }),
    choice('variant', 'Estilo', 'filled', [['filled', 'Preenchido'], ['outline', 'Contorno']], { prop: 'variant' }),
    bool('isCompact', 'Compacto', false, { prop: 'isCompact' }),
    bool('icon', 'Ícone', false, { prop: 'icon' }),
    bool('closable', 'Removível', false, { prop: 'onClose' }),
    bool('link', 'Como link', false, { prop: 'href' }),
    bool('isEditable', 'Editável', false, { prop: 'isEditable', hint: 'Dê dois cliques no texto.' }),
    bool('isDisabled', 'Desativado', false, { prop: 'isDisabled' }),
    bool('group', 'Em grupo', false),
  ],
  Preview: ({ values }) => <Demo key={`${values.text}-${values.closable}`} values={values} />,
  Sample: ({ option }) => <Label color={option as LabelProps['color']}>{colors[option as keyof typeof colors]}</Label>,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma etiqueta curta que <b>classifica ou chama atenção</b>: categoria, filtro aplicado, estado ou prévia de um recurso.
        </>
      }
      sections={[
        {
          title: 'Contagem',
          good: { caption: 'Categoria em rótulo.', node: <Label color="blue">Produção</Label> },
          bad: { caption: 'Só um número é papel do Badge.', node: <Label color="blue">7</Label> },
        },
        {
          title: 'Cor e sentido',
          good: {
            caption: 'Estado com cor, ícone e palavra.',
            node: <Label status="danger">Falhou</Label>,
          },
          bad: { caption: 'Só a cor não diz nada a quem não a distingue.', node: <Label color="red">api</Label> },
        },
      ]}
      tips={['“Beta” e prévia: roxo, compacto, ao lado do título e clicável, com explicação.', 'Descontinuado: cinza, com a palavra escrita.']}
    />
  ),
  code: (v) => {
    const status = statuses.includes(String(v.status))
    const tag = (text: string, pad = ''): [string, string][] => [
      [`${pad}<Label`, 'text'],
      ...(status ? [[`${pad}  status="${v.status}"`, 'status']] : [[`${pad}  color="${v.color}"`, 'color']]) as [string, string][],
      ...(v.variant !== 'filled' ? [[`${pad}  variant="outline"`, 'variant']] : []) as [string, string][],
      ...(v.isCompact ? [[`${pad}  isCompact`, 'isCompact']] : []) as [string, string][],
      ...(v.icon && !status ? [[`${pad}  icon={<CubeIcon />}`, 'icon']] : []) as [string, string][],
      ...(v.closable ? [[`${pad}  onClose={() => remover()}`, 'closable'], [`${pad}  closeBtnAriaLabel=${attr(`Remover ${text}`)}`, 'closable']] : []) as [string, string][],
      ...(v.link ? [[`${pad}  href="#detalhes"`, 'link']] : []) as [string, string][],
      ...(v.isEditable ? [[`${pad}  isEditable`, 'isEditable']] : []) as [string, string][],
      ...(v.isDisabled ? [[`${pad}  isDisabled`, 'isDisabled']] : []) as [string, string][],
      [`${pad}>`, 'text'],
      [`${pad}  {${JSON.stringify(text)}}`, 'text'],
      [`${pad}</Label>`, 'text'],
    ]
    return [
      ...example({
        imports: ['Label', ...(v.group ? ['LabelGroup'] : [])],
        extraImports: [icons(!!v.icon && !status && 'CubeIcon')],
        body: v.group
          ? lines(['<LabelGroup categoryName="Ambiente" numLabels={2}>', 'group'], ...tag(String(v.text), '  '), ['  <Label>Homologação</Label>', 'group'], ['  <Label>Teste</Label>', 'group'], '</LabelGroup>')
          : lines(...tag(String(v.text))),
      }),
      ...(v.closable ? lines('', 'function remover() {', '  // tire o item da sua lista', '}') : []),
    ]
  },
  props: propTable<LabelProps>()([
    { name: 'color', type: "'blue' | 'teal' | 'green' | 'orange' | 'purple' | 'red' …", default: "'blue'", description: 'Cor sem significado fixo.' },
    { name: 'status', type: "'success' | 'warning' | 'danger' | 'info' | 'custom'", default: '—', description: 'Cor e ícone de estado.' },
    { name: 'variant', type: "'filled' | 'outline' | 'overflow' | 'add'", default: "'filled'", description: 'Estilo.' },
    { name: 'isCompact', type: 'boolean', default: 'false', description: 'Menor.' },
    { name: 'onClose', type: '(event) => void', default: '—', description: 'Mostra o X.' },
    { name: 'href', type: 'string', default: '—', description: 'Vira link.' },
    { name: 'isEditable', type: 'boolean', default: 'false', description: 'Texto editável no lugar.' },
    { name: 'textMaxWidth', type: 'string', default: '—', description: 'Corta com reticências.' },
  ]),
}

export default doc
