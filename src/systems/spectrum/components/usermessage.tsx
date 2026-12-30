import { AttachmentGrid, AttachmentGridItem, AttachmentPreview, UserMessage, type UserMessageProps } from '@react-spectrum/ai'
import { Image } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { jsx, line, propTable, text } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example } from '../kit'

const column = style({ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: 12 })
const grid = style({ maxWidth: 320, height: 128 })

const files = [
  { id: 'capa', name: 'capa.png', type: 'image/png', src: art(1) },
  { id: 'fundo', name: 'fundo.png', type: 'image/png', src: art(3) },
  { id: 'roteiro', name: 'roteiro.pdf', type: 'application/pdf', src: undefined },
]

function Demo({ v }: { v: Partial<Values> }) {
  const content = v.content ?? ''
  return (
    <div className={`sp-wide ${column}`}>
      <UserMessage>
        {content === 'image' && <Image slot="image" src={art(2)} alt="Ilustração de montanhas" />}
        {content === 'files' && (
          <AttachmentGrid aria-label="Arquivos enviados" align="end" styles={grid}>
            {files.map((f) => (
              <AttachmentGridItem key={f.id} id={f.id} textValue={f.name} aria-label={f.name}>
                <AttachmentPreview slot="thumbnail" mimeType={f.type} src={f.src} alt="" />
              </AttachmentGridItem>
            ))}
          </AttachmentGrid>
        )}
        <span>{String(v.text ?? 'Deixe esta imagem com cores mais quentes.')}</span>
      </UserMessage>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('text', 'Mensagem', 'Deixe esta imagem com cores mais quentes.', { prop: false }),
    choice('content', 'Conteúdo', '', [['', 'Só texto'], ['image', 'Com imagem'], ['files', 'Com arquivos']], { prop: 'children' }),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          UserMessage é o <b>balão do que a pessoa escreveu</b>, alinhado ao fim da conversa. A resposta do assistente fica fora de balão, como texto corrido.
        </>
      }
      sections={[
        {
          title: 'Balão só para quem pergunta',
          good: { caption: 'O pedido fica no balão.', node: <Demo v={{ text: 'Resuma o relatório.' }} /> },
          bad: { caption: 'Uma resposta longa dentro do balão fica estreita e difícil de ler.', node: <Demo v={{ text: 'Claro! Aqui vai um resumo com os principais pontos do relatório, organizado por trimestre, com as comparações de sempre e as observações do time.' }} /> },
        },
      ]}
      tips={['Mostre o texto como a pessoa escreveu.', 'Dê nome a cada arquivo anexado, para o leitor de tela.']}
    />
  ),
  code: (v) =>
    example({
      ai: [...(v.content === 'files' ? ['AttachmentGrid', 'AttachmentGridItem', 'AttachmentPreview'] : []), 'UserMessage'],
      imports: v.content === 'image' ? ['Image'] : [],
      body: jsx(
        'UserMessage',
        [],
        [
          ...(v.content === 'image' ? [line('<Image slot="image" src="/foto.png" alt="Ilustração de montanhas" />', 'content')] : []),
          ...(v.content === 'files'
            ? [
                line('<AttachmentGrid aria-label="Arquivos enviados" align="end">', 'content'),
                line('  <AttachmentGridItem textValue="capa.png" aria-label="capa.png">', 'content'),
                line('    <AttachmentPreview slot="thumbnail" mimeType="image/png" src="/capa.png" alt="" />', 'content'),
                line('  </AttachmentGridItem>', 'content'),
                line('  <AttachmentGridItem textValue="roteiro.pdf" aria-label="roteiro.pdf">', 'content'),
                line('    <AttachmentPreview slot="thumbnail" mimeType="application/pdf" />', 'content'),
                line('  </AttachmentGridItem>', 'content'),
                line('</AttachmentGrid>', 'content'),
              ]
            : []),
          line('<span>', undefined),
          { ...text('text', v.text), text: `  ${text('text', v.text).text}` },
          line('</span>'),
        ],
      ),
    }),
  props: propTable<UserMessageProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto, imagem (slot="image") ou AttachmentGrid.' },
    { name: 'styles', type: 'StyleString', default: '—', description: 'Estilos da macro style().' },
  ]),
}

export default doc
