import { Button, Content, DropZone, type DropZoneProps, FileTrigger, Heading, IllustratedMessage } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import DropToUpload from '@react-spectrum/s2/illustrations/linear/DropToUpload'
import { useState } from 'react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Zone({ v }: { v: Partial<Values> }) {
  const [name, setName] = useState('')
  return (
    <DropZone
      size={(v.size ?? 'M') as DropZoneProps['size']}
      isFilled={!!name || !!v.isFilled}
      replaceMessage={v.replaceMessage ? String(v.replaceMessage) : 'Solte para trocar o arquivo'}
      styles={style({ width: 'full' })}
      onDrop={async (event) => {
        const item = event.items.find((i) => i.kind === 'file')
        if (item?.kind === 'file') setName(item.name)
      }}
    >
      <IllustratedMessage>
        <DropToUpload />
        <Heading>{name || 'Solte um PDF aqui'}</Heading>
        <Content>
          <FileTrigger acceptedFileTypes={['.pdf']} onSelect={(files) => setName(files?.[0]?.name ?? '')}>
            <Button variant="secondary">Escolher arquivo</Button>
          </FileTrigger>
        </Content>
      </IllustratedMessage>
    </DropZone>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G']]),
    bool('isFilled', 'Já preenchida', false, { hint: 'Ao arrastar outro arquivo, mostra a mensagem de troca.' }),
    txt('replaceMessage', 'Mensagem de troca', 'Solte para trocar o arquivo'),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Zone v={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          DropZone é a área que recebe arquivos ou textos <b>arrastados</b>. Sempre ofereça também um botão, com <b>FileTrigger</b>.
        </>
      }
      sections={[
        {
          title: 'Dizer o que é aceito',
          good: { caption: 'O tipo aparece antes de a pessoa tentar, e há um botão.', node: <Zone v={{ size: 'S' }} /> },
          bad: {
            caption: 'Só arrastar, sem dizer o quê: não serve para teclado nem toque.',
            node: (
              <DropZone size="S">
                <IllustratedMessage>
                  <Heading>Solte aqui</Heading>
                </IllustratedMessage>
              </DropZone>
            ),
          },
        },
      ]}
      tips={['A borda e o fundo mudam quando o arquivo passa por cima.', 'Depois de preenchida, deixe claro que dá para trocar.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Content', 'DropZone', 'FileTrigger', 'Heading', 'IllustratedMessage'],
      illustrations: ['DropToUpload'],
      extraImports: [useStateImport],
      setup: [line("const [name, setName] = useState('')")],
      body: jsx(
        'DropZone',
        [
          str('size', v.size, 'M'),
          v.isFilled ? { key: 'isFilled', text: 'isFilled' } : line('isFilled={!!name}'),
          str('replaceMessage', v.replaceMessage, ''),
          line("onDrop={(e) => setName(e.items.find((i) => i.kind === 'file')?.name ?? '')}"),
        ],
        jsx('IllustratedMessage', [], [
          line('<DropToUpload />'),
          line("<Heading>{name || 'Solte um PDF aqui'}</Heading>"),
          ...jsx('Content', [], jsx('FileTrigger', [line("acceptedFileTypes={['.pdf']}"), line("onSelect={(files) => setName(files?.[0]?.name ?? '')}")], [line('<Button variant="secondary">Escolher arquivo</Button>')])),
        ]),
      ),
    }),
  props: propTable<DropZoneProps>()([
    { name: 'onDrop', type: '(e: DropEvent) => void', default: '—', description: 'Chamado com o que foi solto.' },
    { name: 'getDropOperation', type: '(types, allowed) => DropOperation', default: '—', description: 'Diz o que aceitar.' },
    { name: 'isFilled', type: 'boolean', default: 'false', description: 'Já tem conteúdo.' },
    { name: 'replaceMessage', type: 'string', default: '—', description: 'Texto ao arrastar sobre uma área preenchida.' },
    { name: 'size', type: "'S' | 'M' | 'L'", default: "'M'", description: 'Tamanho.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Em geral um IllustratedMessage.' },
  ]),
}

export default doc
