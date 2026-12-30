import { useId, useRef } from 'react'
import { Heading } from '@astryxdesign/core/Heading'
import { Outline, type OutlineProps } from '@astryxdesign/core/Outline'
import { Text } from '@astryxdesign/core/Text'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const sections = [
  { key: 'visao', label: 'Visão geral', level: 2 },
  { key: 'instalar', label: 'Instalação', level: 2 },
  { key: 'temas', label: 'Temas', level: 3 },
  { key: 'duvidas', label: 'Dúvidas', level: 2 },
]

function Demo({ values }: { values: Values }) {
  const prefix = useId()
  const scroller = useRef<HTMLDivElement>(null)
  const items = sections.map((s) => ({ id: `${prefix}${s.key}`, label: s.label, level: values.levels ? s.level : 2 }))
  return (
    <NoNavigation className="ax-box">
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 12, height: 240, padding: 12, boxSizing: 'border-box' }}>
        <Outline items={items} density={values.density as OutlineProps['density']} scrollContainerRef={scroller} hasScrollOnClick={values.hasScrollOnClick as boolean} label="Nesta página" />
        <div ref={scroller} style={{ overflow: 'auto' }}>
          {items.map((item) => (
            <section key={item.id}>
              <Heading level={3} id={item.id}>
                {item.label}
              </Heading>
              <p style={{ minHeight: 140 }}>
                <Text type="supporting">Texto de exemplo desta seção. Role para ver o marcador acompanhar.</Text>
              </p>
            </section>
          ))}
        </div>
      </div>
    </NoNavigation>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('density', 'Densidade', 'default', [['default', 'Padrão'], ['compact', 'Compacta']]),
    bool('levels', 'Subníveis', true, { prop: 'items[].level' }),
    bool('hasScrollOnClick', 'Rolar ao clicar', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Outline é o <b>sumário de uma página longa</b>: mostra as seções e marca onde a leitura está.</>}
      sections={[
        {
          title: 'Dentro da página',
          good: { caption: 'Seções de um artigo ou de uma tela de ajustes.', node: <Outline items={[{ id: 'ax-a', label: 'Perfil', level: 2 }, { id: 'ax-b', label: 'Segurança', level: 2 }]} activeId="ax-a" hasScrollOnClick={false} label="Exemplo certo" /> },
          bad: { caption: 'Para trocar de rota, use SideNav ou TopNav.', node: <Outline items={[{ id: 'ax-c', label: 'Painel', level: 1 }, { id: 'ax-d', label: 'Faturas', level: 1 }]} activeId="ax-c" hasScrollOnClick={false} label="Exemplo errado" /> },
        },
      ]}
      tips={['Os ids dos itens precisam ser os ids dos títulos.', 'Com cabeçalho fixo, informe a altura em offset.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Outline'],
      extraImports: ['', 'const items = [', "  { id: 'visao', label: 'Visão geral', level: 2 },", v.levels ? line("  { id: 'temas', label: 'Temas', level: 3 },", 'levels') : line("  { id: 'temas', label: 'Temas', level: 2 },", 'levels'), ']'],
      body: jsx('Outline', [line('items={items}'), str('density', v.density, 'default'), !v.hasScrollOnClick && line('hasScrollOnClick={false}', 'hasScrollOnClick'), line('label="Nesta página"')]),
    }),
  props: propTable<OutlineProps>()([
    { name: 'items', type: '{ id, label, level }[]', default: '—', description: 'Títulos em ordem.' },
    { name: 'activeId', type: 'string', default: '—', description: 'Item atual, se você controlar.' },
    { name: 'onActiveIdChange', type: '(id) => void', default: '—', description: 'Avisa a troca.' },
    { name: 'density', type: "'default' | 'compact'", default: "'default'", description: 'Espaçamento.' },
    { name: 'scrollContainerRef', type: 'RefObject<HTMLElement>', default: '—', description: 'Área que rola, se não for a página.' },
    { name: 'offset', type: 'number', default: '0', description: 'Altura de um cabeçalho fixo.' },
    { name: 'hasScrollOnClick', type: 'boolean', default: 'true', description: 'Rola até o título ao clicar.' },
    { name: 'label', type: 'string', default: "'Table of contents'", description: 'Nome da região.' },
  ]),
}

export default doc
