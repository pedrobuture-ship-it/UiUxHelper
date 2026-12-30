import { Anchor, type AnchorProps } from 'antd'
import { useId, useRef } from 'react'
import { jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const parts = [
  ['resumo', 'Resumo'],
  ['valores', 'Valores'],
  ['prazos', 'Prazos'],
  ['contato', 'Contato'],
]

function Demo({ values: v }: { values: Values }) {
  const box = useRef<HTMLDivElement>(null)
  const id = useId().replace(/[^\w-]/g, '')
  const horizontal = v.direction === 'horizontal'
  const items: AnchorProps['items'] = parts.map(([key, title]) => ({
    key,
    title,
    href: `#${id}${key}`,
    children: v.nested && !horizontal && key === 'valores' ? [{ key: 'impostos', title: 'Impostos', href: `#${id}impostos` }] : undefined,
  }))
  const section = (key: string, title: string, height = 130) => (
    <section key={key} id={`${id}${key}`} style={{ height, padding: '0 0 8px' }}>
      <b>{title}</b>
      <p>Texto da seção.</p>
    </section>
  )
  return (
    <div className="an-wide" style={{ display: 'flex', flexDirection: horizontal ? 'column' : 'row', gap: 12 }}>
      <div style={{ order: horizontal ? 0 : 1, minWidth: 110 }}>
        <Anchor
          affix={false}
          direction={v.direction as AnchorProps['direction']}
          items={items}
          getContainer={() => box.current ?? window}
          targetOffset={Number(v.targetOffset)}
          showInkInFixed
          // Sem isto o link trocaria o endereço da página, que aqui guarda as janelas abertas.
          onClick={(e) => e.preventDefault()}
        />
      </div>
      <div ref={box} className="an-scroll" style={{ flex: 1, height: 200, padding: 12 }}>
        {parts.flatMap(([key, title]) => [section(key, title), v.nested && !horizontal && key === 'valores' && section('impostos', 'Impostos')])}
      </div>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('direction', 'Direção', 'vertical', [
      ['vertical', 'Coluna', 'Ao lado do texto, em páginas longas.'],
      ['horizontal', 'Linha', 'Acima do texto; não aceita subitens.'],
    ]),
    bool('nested', 'Subitens', false, { prop: 'items', hint: 'Só na vertical.' }),
    range('targetOffset', 'Folga ao saltar (px)', 0, [0, 80, 10], { hint: 'Compensa uma barra fixa no topo.' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.direction)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Lista de links para <b>partes da mesma página</b>. Rola até a seção e marca onde a pessoa está.
        </>
      }
      sections={[
        {
          title: 'Destino',
          good: { caption: 'Títulos curtos, iguais aos das seções.', node: <p>Resumo · Valores · Prazos</p> },
          bad: { caption: 'Para outra página use Menu ou um link comum.', node: <p>Ir para Faturas ↗</p> },
        },
      ]}
      tips={[
        'Se a rolagem for de um contêiner, e não da janela, passe getContainer.',
        'O endereço muda por pushState, então o seletor :target do CSS não é atualizado.',
        'Ela fica presa ao rolar a página (affix). Dentro de uma caixa própria, como neste exemplo, passe affix={false}.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Anchor'],
      setup: [
        ...lines(
          'const items = [',
          "  { key: 'resumo', href: '#resumo', title: 'Resumo' },",
          v.nested && v.direction === 'vertical'
            ? ["  { key: 'valores', href: '#valores', title: 'Valores', children: [{ key: 'impostos', href: '#impostos', title: 'Impostos' }] },", 'nested']
            : "  { key: 'valores', href: '#valores', title: 'Valores' },",
          "  { key: 'prazos', href: '#prazos', title: 'Prazos' },",
          ']',
          '',
        ),
      ],
      body: jsx('Anchor', [
        str('direction', v.direction, 'vertical'),
        num('targetOffset', v.targetOffset, 0),
        line('items={items}'),
      ]),
    }),
  props: propTable<AnchorProps>()([
    { name: 'items', type: '{ key, href, title, target, children }[]', default: '—', description: 'Os links.' },
    { name: 'direction', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Orientação.' },
    { name: 'affix', type: 'boolean | AffixProps', default: 'true', description: 'Fica presa ao rolar.' },
    { name: 'getContainer', type: '() => HTMLElement', default: '() => window', description: 'Área que rola.' },
    { name: 'offsetTop', type: 'number', default: '0', description: 'Distância do topo ao fixar.' },
    { name: 'targetOffset', type: 'number', default: 'offsetTop', description: 'Folga ao saltar para a seção.' },
    { name: 'replace', type: 'boolean', default: 'false', description: 'Troca o endereço sem criar histórico.' },
    { name: 'onChange', type: '(link) => void', default: '—', description: 'Muda o destaque.' },
    { name: 'onClick', type: '(e, link) => void', default: '—', description: 'Clique num link.' },
  ]),
}

export default doc
