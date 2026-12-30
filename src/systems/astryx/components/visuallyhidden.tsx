import { Text } from '@astryxdesign/core/Text'
import { VisuallyHidden, type VisuallyHiddenProps } from '@astryxdesign/core/VisuallyHidden'
import { line, propTable, text } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [txt('children', 'Texto escondido', 'mensagens não lidas'), bool('reveal', 'Revelar o que o leitor de tela lê')],
  Preview: ({ values }) => (
    <Text type="body">
      <span aria-hidden>✉ </span>
      <b>3</b>
      {values.reveal ? (
        <span style={{ outline: '1px dashed currentColor', marginInlineStart: 4, paddingInline: 4 }}>{String(values.children)}</span>
      ) : (
        <VisuallyHidden> {String(values.children)}</VisuallyHidden>
      )}
    </Text>
  ),
  Usage: () => (
    <Usage
      intro={<>VisuallyHidden deixa um texto <b>só para o leitor de tela</b>: completa o sentido de um número, um ícone ou um estado mostrado por cor.</>}
      sections={[
        {
          title: 'Completar o sentido',
          good: {
            caption: 'Quem vê lê “3”; quem ouve, “3 mensagens”.',
            node: (
              <span>
                ✉ 3<VisuallyHidden> mensagens</VisuallyHidden>
              </span>
            ),
          },
          bad: { caption: 'Sem o texto, o leitor anuncia um número solto.', node: <span>✉ 3</span> },
        },
      ]}
      tips={['Não serve para esconder de todo mundo: não renderize, ou use hidden.', 'Nada de controles dentro dele: não recebem clique.', 'Para anunciar mudanças, o gancho useAnnounce.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['VisuallyHidden'],
      body: [line('<span>'), line('  <span aria-hidden>✉ </span>3'), line('  <VisuallyHidden>'), { ...text('children', v.children), text: `    ${text('children', v.children).text}` }, line('  </VisuallyHidden>'), line('</span>')],
    }),
  props: propTable<VisuallyHiddenProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O texto para tecnologias assistivas.' },
    { name: 'as', type: 'ElementType', default: "'span'", description: 'A etiqueta HTML usada.' },
  ]),
}

export default doc
