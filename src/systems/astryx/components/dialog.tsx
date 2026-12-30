import { useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Dialog, DialogHeader, type DialogProps } from '@astryxdesign/core/Dialog'
import { Layout, LayoutContent, LayoutFooter } from '@astryxdesign/core/Layout'
import { TextInput } from '@astryxdesign/core/TextInput'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [isOpen, setOpen] = useState(false)
  const [name, setName] = useState('Ana Prado')
  const inline = values.show === 'inline'
  return (
    <>
      {!inline && <Button label="Editar perfil" onClick={() => setOpen(true)} />}
      <Dialog isInline={inline} isOpen={inline || isOpen} onOpenChange={setOpen} purpose={values.purpose as DialogProps['purpose']} variant={values.variant as DialogProps['variant']} width={Number(values.width)}>
        <Layout
          height="auto"
          header={<DialogHeader title={String(values.title)} subtitle={String(values.subtitle) || undefined} onOpenChange={values.close ? setOpen : undefined} />}
          content={
            <LayoutContent>
              <TextInput label="Nome" value={name} onChange={setName} />
            </LayoutContent>
          }
          footer={
            <LayoutFooter>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'end' }}>
                <Button label="Cancelar" onClick={() => setOpen(false)} />
                <Button label="Salvar" variant="primary" onClick={() => setOpen(false)} />
              </div>
            </LayoutFooter>
          }
        />
      </Dialog>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('show', 'Mostrar', 'inline', [['inline', 'No quadro', 'isInline: só a aparência.'], ['modal', 'Ao clicar', 'Modal de verdade, cobre a tela toda.']], { prop: 'isInline' }),
    txt('title', 'Título', 'Editar perfil'),
    txt('subtitle', 'Subtítulo', ''),
    choice('purpose', 'Como fecha', 'form', [['info', 'Fácil', 'Esc ou clique fora.'], ['form', 'Formulário', 'Clique fora não fecha.'], ['required', 'Obrigatório', 'Nem Esc.']]),
    choice('variant', 'Tamanho', 'standard', [['standard', 'Normal'], ['fullscreen', 'Tela cheia']]),
    range('width', 'Largura', 400, [280, 560, 20]),
    bool('close', 'Botão de fechar', true, { prop: 'DialogHeader onOpenChange' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Dialog abre uma <b>janela por cima da página</b> que pede uma resposta antes de seguir.</>}
      sections={[
        {
          title: 'Precisa interromper?',
          good: { caption: 'Uma tarefa curta e focada, com título claro.', node: <div>[ Renomear arquivo ] · campo · Salvar</div> },
          bad: { caption: 'Um recado simples cabe num Banner ou num Toast.', node: <div>[ Arquivo salvo! ] · OK</div> },
        },
      ]}
      tips={['Com campos, use purpose="form".', 'Não empilhe diálogos (só um AlertDialog por cima).', 'O foco volta sozinho para quem abriu.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Dialog', 'DialogHeader', 'Layout', 'LayoutContent'],
      extraImports: [useStateImport],
      setup: ['const [isOpen, setOpen] = useState(false)', ''],
      body: [
        line('<>'),
        line('  <Button label="Editar perfil" onClick={() => setOpen(true)} />'),
        ...jsx(
          'Dialog',
          [line('isOpen={isOpen}'), line('onOpenChange={setOpen}'), str('purpose', v.purpose, 'info'), str('variant', v.variant, 'standard'), num('width', v.width, 400)],
          [
            line('<Layout'),
            line(`  header={<DialogHeader title="${String(v.title).replaceAll('"', '&quot;')}"${v.subtitle ? ` subtitle="${String(v.subtitle).replaceAll('"', '&quot;')}"` : ''}${v.close ? ' onOpenChange={setOpen}' : ''} />}`, 'title'),
            line('  content={<LayoutContent>Campos aqui</LayoutContent>}'),
            line('/>'),
          ],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<DialogProps>()([
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Abrir e fechar.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Em geral Layout com DialogHeader.' },
    { name: 'purpose', type: "'info' | 'form' | 'required'", default: "'info'", description: 'Como pode ser dispensado.' },
    { name: 'variant', type: "'standard' | 'fullscreen'", default: "'standard'", description: 'Normal ou tela cheia.' },
    { name: 'width', type: 'number | string', default: '400', description: 'Largura preferida.' },
    { name: 'maxHeight', type: 'number | string', default: "'75dvh'", description: 'Altura máxima.' },
    { name: 'position', type: 'DialogPosition', default: 'centro', description: 'Posição fixa.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '—', description: 'Espaço interno.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'Sem modal, para prévias.' },
  ]),
}

export default doc
