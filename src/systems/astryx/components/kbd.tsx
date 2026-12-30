import { Kbd, type KbdProps } from '@astryxdesign/core/Kbd'
import { Text } from '@astryxdesign/core/Text'
import { jsx, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [choice('keys', 'Atalho', 'mod+k', [['mod+k', 'mod+k'], ['mod+shift+p', 'mod+shift+p'], ['enter', 'enter'], ['esc', 'esc'], ['alt+up', 'alt+up']])],
  Preview: ({ values }) => (
    <Text type="large">
      Buscar: <Kbd keys={String(values.keys)} />
    </Text>
  ),
  Usage: () => (
    <Usage
      intro={<>Kbd desenha um <b>atalho de teclado</b>. Só mostra: quem escuta as teclas é o seu código.</>}
      sections={[
        {
          title: 'Em qualquer sistema',
          good: { caption: 'mod vira ⌘ no Mac e Ctrl nos demais.', node: <Kbd keys="mod+s" /> },
          bad: { caption: 'Fixar ctrl confunde quem usa Mac.', node: <Kbd keys="ctrl+s" /> },
        },
      ]}
      tips={['O atalho complementa um controle visível; não pode ser o único caminho.']}
    />
  ),
  code: (v) => example({ imports: ['Kbd'], body: jsx('Kbd', [str('keys', v.keys)]) }),
  props: propTable<KbdProps>()([{ name: 'keys', type: 'string', default: '—', description: 'Teclas separadas por +; aceita mod.' }]),
}

export default doc
