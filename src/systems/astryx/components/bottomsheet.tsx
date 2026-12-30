import { useState } from 'react'
import { BottomSheet, type BottomSheetProps } from '@astryxdesign/core/BottomSheet'
import { Button } from '@astryxdesign/core/Button'
import { List, ListItem } from '@astryxdesign/core/List'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [isOpen, setOpen] = useState(false)
  return (
    <>
      <Button label="Compartilhar" onClick={() => setOpen(true)} />
      <BottomSheet isOpen={isOpen} onOpenChange={setOpen} label="Compartilhar" height={values.height as BottomSheetProps['height']} purpose={values.purpose as BottomSheetProps['purpose']} hasScrim={values.hasScrim as boolean} snapPoints={values.snap ? ['30%'] : undefined}>
        <List header="Compartilhar">
          {['Copiar link', 'Enviar por e-mail', 'Baixar PDF'].map((item) => (
            <ListItem key={item} label={item} onClick={() => setOpen(false)} />
          ))}
        </List>
      </BottomSheet>
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('height', 'Altura', 'hug', [['hug', 'Do conteúdo'], ['capped', 'Média'], ['tall', 'Alta']]),
    choice('purpose', 'Como fecha', 'info', [['info', 'Fácil'], ['form', 'Formulário'], ['required', 'Obrigatório']]),
    bool('hasScrim', 'Escurecer o fundo', true),
    bool('snap', 'Parada intermediária', false, { prop: 'snapPoints' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>BottomSheet é uma <b>folha que sobe de baixo</b>, pensada para toque: filtros, compartilhar, ações rápidas.</>}
      sections={[
        {
          title: 'Onde faz sentido',
          good: { caption: 'No celular, perto do polegar.', node: <div>▁▁ Compartilhar ▁▁</div> },
          bad: { caption: 'Conteúdo enorme: quebre em etapas, uma folha cada.', node: <div>▁ 40 campos rolando ▁</div> },
        },
      ]}
      tips={['Não empilhe mais que duas ou três folhas.', 'Com dados digitados, purpose="form".']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BottomSheet', 'Button'],
      extraImports: [useStateImport],
      setup: ['const [isOpen, setOpen] = useState(false)', ''],
      body: [
        line('<>'),
        line('  <Button label="Compartilhar" onClick={() => setOpen(true)} />'),
        ...jsx(
          'BottomSheet',
          [line('isOpen={isOpen}'), line('onOpenChange={setOpen}'), line('label="Compartilhar"'), str('height', v.height, 'capped'), str('purpose', v.purpose, 'info'), !v.hasScrim && line('hasScrim={false}', 'hasScrim'), flag('snap', v.snap, "snapPoints={['30%']}")],
          [line('<p>Opções</p>')],
        ).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<BottomSheetProps>()([
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberta.' },
    { name: 'onOpenChange', type: '(isOpen) => void', default: '—', description: 'Abrir e fechar.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome (não há título embutido).' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo rolável.' },
    { name: 'height', type: "'hug' | 'capped' | 'tall' | número", default: "'capped'", description: 'Altura.' },
    { name: 'snapPoints', type: '(number | string)[]', default: '—', description: 'Outras paradas ao arrastar.' },
    { name: 'purpose', type: "'info' | 'form' | 'required'", default: "'info'", description: 'Como pode ser dispensada.' },
    { name: 'hasScrim', type: 'boolean', default: 'true', description: 'Fundo escurecido.' },
  ]),
}

export default doc
