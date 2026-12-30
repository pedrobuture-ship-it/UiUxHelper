import { Toolbar, ToolbarButton, ToolbarDivider, ToolbarToggleButton, Tooltip, type ToolbarProps } from '@fluentui/react-components'
import { DeleteRegular, TextBoldRegular, TextItalicRegular, TextUnderlineRegular } from '@fluentui/react-icons'
import { bool, choice } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const marks = [
  ['bold', 'Negrito', TextBoldRegular],
  ['italic', 'Itálico', TextItalicRegular],
  ['underline', 'Sublinhado', TextUnderlineRegular],
] as const

function Bar({ values }: { values: Values }) {
  return (
    <Toolbar size={values.size as ToolbarProps['size']} vertical={values.vertical as boolean} aria-label="Formatação">
      {marks.map(([value, label, Icon]) => (
        <Tooltip key={value} content={label} relationship="label">
          <ToolbarToggleButton name="estilo" value={value} icon={<Icon />} />
        </Tooltip>
      ))}
      {values.divider && <ToolbarDivider />}
      <ToolbarButton icon={<DeleteRegular />}>Excluir</ToolbarButton>
    </Toolbar>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('vertical', 'Vertical'),
    bool('divider', 'Separador', true, { prop: false, hint: 'Deixe ações destrutivas longe das demais.' }),
  ],

  Preview: ({ values }) => <Bar values={values} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Reúne <b>ações usadas com frequência</b> na tela ou tarefa atual, como a formatação de um editor.
        </>
      }
      tips={[
        'Nunca quebra para uma segunda linha: use Overflow para o que não couber.',
        'Agrupe ações relacionadas com separadores ou espaço.',
        'Botão só com ícone precisa de tooltip e nome acessível.',
        'Com mais de uma barra na tela, dê aria-label a cada uma.',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['Toolbar', 'ToolbarButton', ...(v.divider ? ['ToolbarDivider'] : []), 'ToolbarToggleButton', 'Tooltip'],
      extraImports: [{ text: "import { DeleteRegular, TextBoldRegular } from '@fluentui/react-icons'" }],
      body: jsx(
        'Toolbar',
        [str('size', v.size, 'medium'), flag('vertical', v.vertical), { text: 'aria-label="Formatação"' }],
        [
          line('<Tooltip content="Negrito" relationship="label">'),
          line('  <ToolbarToggleButton name="estilo" value="bold" icon={<TextBoldRegular />} />'),
          line('</Tooltip>'),
          ...(v.divider ? [line('<ToolbarDivider />', 'divider')] : []),
          line('<ToolbarButton icon={<DeleteRegular />}>Excluir</ToolbarButton>'),
        ],
      ),
    }),

  props: propTable<ToolbarProps>()([
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'vertical', type: 'boolean', default: 'false', description: 'Na vertical.' },
    { name: 'checkedValues', type: 'Record<string, string[]>', default: '—', description: 'Botões ligados, por nome.' },
    { name: 'onCheckedValueChange', type: '(ev, data) => void', default: '—', description: 'Chamado ao alternar.' },
  ]),
}

export default doc
