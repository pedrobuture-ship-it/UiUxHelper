import { Typography, type TdTextProps as TextProps, type TdTitleProps as TitleProps } from 'tdesign-react'
import { flag, jsx, propTable, raw, str, text } from '../../code'
import { bool, choice, range, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const { Title, Text, Paragraph } = Typography
const long =
  'A equipe revisou o contrato na terça-feira e marcou três pontos em aberto: o prazo de entrega, a forma de pagamento e a garantia. Cada um tem um responsável e uma data para voltar com a resposta.'
const marks = ['strong', 'italic', 'underline', 'delete', 'code', 'keyboard', 'mark'] as const

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Peça', 'text', [
      ['title', 'Title', 'Cabeçalho de h1 a h6.'],
      ['paragraph', 'Paragraph', 'Bloco de texto corrido.'],
      ['text', 'Text', 'Trecho dentro de uma frase, com marcações.'],
    ], { prop: false }),
    txt('content', 'Texto', 'Relatório mensal', { prop: 'children' }),
    select('level', 'Nível do título', 'h3', ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']),
    select('theme', 'Cor (Text)', '', [['', 'Padrão'], ['primary', 'Marca'], ['secondary', 'Apoio'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['error', 'Erro']]),
    bool('strong', 'Negrito (Text)'),
    bool('italic', 'Itálico (Text)'),
    bool('underline', 'Sublinhado (Text)'),
    bool('delete', 'Riscado (Text)'),
    bool('code', 'Código (Text)'),
    bool('keyboard', 'Tecla (Text)'),
    bool('mark', 'Marca-texto (Text)'),
    bool('disabled', 'Desativado (Text)'),
    bool('copyable', 'Botão de copiar (Text)'),
    bool('ellipsis', 'Cortar com reticências', false, { hint: 'No Paragraph o exemplo usa um texto longo.' }),
    range('row', 'Linhas antes do corte', 2, [1, 4, 1], { prop: 'ellipsis.row' }),
  ],
  Preview: ({ values: v }) => {
    const content = String(v.content)
    const ellipsis = v.ellipsis ? { row: Number(v.row), expandable: true, collapsible: true } : false
    return (
      <div className="td-wide">
        {v.kind === 'title' ? (
          <Title level={v.level as TitleProps['level']} ellipsis={ellipsis}>{content}</Title>
        ) : v.kind === 'paragraph' ? (
          <Paragraph key={`${v.ellipsis}-${v.row}`} ellipsis={ellipsis}>{content}. {long}</Paragraph>
        ) : (
          <Text
            key={`${v.ellipsis}-${v.row}-${v.content}`}
            theme={(v.theme || undefined) as TextProps['theme']}
            {...Object.fromEntries(marks.map((m) => [m, v[m] as boolean]))}
            disabled={v.disabled as boolean}
            copyable={v.copyable as boolean}
            ellipsis={ellipsis}
          >
            {v.ellipsis ? `${content}. ${long}` : content}
          </Text>
        )}
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Typography aplica a escala do sistema a <b>títulos e texto corrido</b>, sem escrever tamanhos à mão.</>}
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'O nível do título segue a estrutura da página.', node: <div><Title level="h4">Faturas</Title><Title level="h6">Em aberto</Title></div> },
          bad: { caption: 'Negrito no lugar de título: o leitor de tela não encontra a seção.', node: <div><p><Text strong>Faturas</Text></p><p><Text strong>Em aberto</Text></p></div> },
        },
        {
          title: 'Ênfase',
          good: { caption: 'Um destaque por frase basta.', node: <p><Text>O boleto vence em </Text><Text strong>5 de março</Text><Text>.</Text></p> },
          bad: { caption: 'Tudo destacado é o mesmo que nada destacado.', node: <p><Text strong underline theme="error">O boleto</Text> <Text mark>vence em</Text> <Text strong theme="primary">5 de março</Text></p> },
        },
      ]}
      tips={['O tema de erro ou alerta pinta o texto, mas não o explica: escreva o motivo.']}
    />
  ),
  code: (v) => {
    if (v.kind !== 'text') {
      const tag = v.kind === 'title' ? 'Title' : 'Paragraph'
      return example({
        imports: ['Typography'],
        setup: [{ text: `const { ${tag} } = Typography`, key: 'kind' }],
        body: jsx(
          tag,
          [v.kind === 'title' && str('level', v.level, 'h1'), raw(v.ellipsis ? 'row' : 'ellipsis', v.ellipsis, `ellipsis={{ row: ${v.row}, expandable: true, collapsible: true }}`)],
          [text('content', v.content)],
        ),
      })
    }
    return example({
      imports: ['Typography'],
      setup: [{ text: 'const { Text } = Typography', key: 'kind' }],
      body: jsx(
        'Text',
        [
          str('theme', v.theme, ''),
          ...marks.map((m) => flag(m, v[m])),
          flag('disabled', v.disabled),
          flag('copyable', v.copyable),
          raw(v.row === 2 ? 'ellipsis' : 'row', v.ellipsis, `ellipsis={{ row: ${v.row}, expandable: true }}`),
        ],
        [text('content', v.content)],
      ),
    })
  },
  props: propTable<TextProps & TitleProps>()([
    { name: 'level', type: "'h1' … 'h6'", default: "'h1'", description: 'Title: nível do cabeçalho.' },
    { name: 'theme', type: "'primary' | 'secondary' | 'success' | 'warning' | 'error'", default: '—', description: 'Text: cor.' },
    { name: 'strong', type: 'boolean', default: 'false', description: 'Negrito.' },
    { name: 'italic', type: 'boolean', default: 'false', description: 'Itálico.' },
    { name: 'underline', type: 'boolean', default: 'false', description: 'Sublinhado.' },
    { name: 'delete', type: 'boolean', default: 'false', description: 'Riscado.' },
    { name: 'code', type: 'boolean', default: 'false', description: 'Trecho de código.' },
    { name: 'keyboard', type: 'boolean', default: 'false', description: 'Desenho de tecla.' },
    { name: 'mark', type: 'string | boolean', default: 'false', description: 'Marca-texto; uma cor em texto troca o fundo.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Aparência desativada.' },
    { name: 'copyable', type: 'boolean | { text, onCopy }', default: 'false', description: 'Ícone que copia o texto.' },
    { name: 'ellipsis', type: 'boolean | { row, expandable, collapsible }', default: 'false', description: 'Corta depois de N linhas.' },
  ]),
}

export default doc
