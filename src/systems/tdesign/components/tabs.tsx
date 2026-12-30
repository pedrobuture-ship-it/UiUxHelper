import { Tabs, type TabsProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const { TabPanel } = Tabs
const initial = ['Resumo', 'Atividade', 'Arquivos']

function Demo({ values: v }: { values: Values }) {
  const [tabs, setTabs] = useState(initial)
  const [value, setValue] = useState<string | number>('Resumo')
  return (
    <div className="td-wide" style={{ border: '1px solid var(--td-component-stroke)' }}>
      <Tabs
        key={`${v.placement}`}
        value={value}
        onChange={setValue}
        theme={v.theme as TabsProps['theme']}
        size={v.size as TabsProps['size']}
        placement={v.placement as TabsProps['placement']}
        disabled={v.disabled as boolean}
        dragSort={v.drag as boolean}
        addable={v.addable as boolean}
        onAdd={() => {
          const name = `Aba ${tabs.length + 1}`
          setTabs([...tabs, name])
          setValue(name)
        }}
        onRemove={({ value: gone }) => setTabs(tabs.filter((t) => t !== gone))}
        onDragSort={({ currentIndex, targetIndex }) => {
          const next = [...tabs]
          next.splice(targetIndex, 0, ...next.splice(currentIndex, 1))
          setTabs(next)
        }}
      >
        {tabs.map((t) => (
          <TabPanel key={t} value={t} label={t} removable={v.removable as boolean}>
            <p style={{ margin: 12 }}>Conteúdo de {t}.</p>
          </TabPanel>
        ))}
      </Tabs>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('theme', 'Estilo', 'normal', [['normal', 'Linha'], ['card', 'Cartão', 'Abas com caixa, boas para documentos abertos.']]),
    choice('size', 'Tamanho', 'medium', [['medium', 'M'], ['large', 'G']]),
    choice('placement', 'Posição', 'top', [['top', 'Cima'], ['bottom', 'Baixo'], ['left', 'Esquerda'], ['right', 'Direita']]),
    bool('addable', 'Botão de nova aba'),
    bool('removable', 'Abas fecháveis', false, { prop: 'TabPanel.removable' }),
    bool('drag', 'Arrastar para reordenar', false, { prop: 'dragSort' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Tabs organiza <b>conteúdos do mesmo nível</b> num espaço só, um por vez.</>}
      sections={[
        {
          title: 'Rótulos',
          good: { caption: 'Curtos, com texto, e o conteúdo troca na mesma página.', node: <p>Resumo · Atividade</p> },
          bad: { caption: 'Só ícones, ou uma aba que abre outra página.', node: <p>▦ · ⚙ · ↗</p> },
        },
      ]}
      tips={['Abas demais não quebram linha: elas rolam.', 'A diretriz pede que o ícone venha sempre com texto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tabs'],
      setup: [line('const { TabPanel } = Tabs'), line('')],
      body: jsx(
        'Tabs',
        [
          line('defaultValue="resumo"'),
          str('theme', v.theme, 'normal'),
          str('size', v.size, 'medium'),
          str('placement', v.placement, 'top'),
          flag('addable', v.addable),
          flag('drag', v.drag, 'dragSort'),
          flag('disabled', v.disabled),
        ],
        [
          line(`<TabPanel value="resumo" label="Resumo"${v.removable ? ' removable' : ''}>…</TabPanel>`, 'removable'),
          line(`<TabPanel value="atividade" label="Atividade"${v.removable ? ' removable' : ''}>…</TabPanel>`, 'removable'),
        ],
      ),
    }),
  props: propTable<TabsProps>()([
    { name: 'value', type: 'string | number', default: '—', description: 'Aba atual (ou defaultValue).' },
    { name: 'theme', type: "'normal' | 'card'", default: "'normal'", description: 'Estilo.' },
    { name: 'size', type: "'medium' | 'large'", default: "'medium'", description: 'Altura.' },
    { name: 'placement', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Onde ficam os rótulos.' },
    { name: 'addable', type: 'boolean', default: 'false', description: 'Botão de adicionar (onAdd).' },
    { name: 'dragSort', type: 'boolean', default: 'false', description: 'Reordenar arrastando (onDragSort).' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa tudo.' },
    { name: 'list', type: 'TabPanelProps[]', default: '—', description: 'Abas em dados, no lugar dos filhos.' },
    { name: 'action', type: 'TNode', default: '—', description: 'Algo ao lado dos rótulos.' },
    { name: 'scrollPosition', type: "'auto' | 'start' | 'center' | 'end'", default: "'auto'", description: 'Para onde rola a aba escolhida.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Trocou de aba.' },
    { name: 'onRemove', type: '({ value }) => void', default: '—', description: 'Fechou uma aba.' },
  ]),
}

export default doc
