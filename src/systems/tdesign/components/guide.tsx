import { Button, Guide, type GuideProps } from 'tdesign-react'
import { useEffect, useRef, useState } from 'react'
import { jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

/** O Guide desenha direto no <body>, fora do quadro, e não aceita outro destino: os pedaços recebem o tema aqui. */
function useThemedGuide(open: boolean, mode: string) {
  useEffect(() => {
    if (!open) return
    const paint = () =>
      document.querySelectorAll('body > [class*="t-guide"], body .t-guide__popup').forEach((el) => {
        if (!el.classList.contains('tdf')) el.classList.add('tdf')
        el.setAttribute('theme-mode', mode)
      })
    const observer = new MutationObserver(paint)
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] })
    paint()
    return () => observer.disconnect()
  }, [open, mode])
}

function Demo({ values: v }: { values: Values }) {
  const [current, setCurrent] = useState(-1)
  const [theme, setTheme] = useState('light')
  const box = useRef<HTMLDivElement>(null)
  const search = useRef<HTMLSpanElement>(null)
  const create = useRef<HTMLSpanElement>(null)
  useThemedGuide(current >= 0, theme)

  const start = () => {
    setTheme(box.current?.closest('[theme-mode]')?.getAttribute('theme-mode') ?? 'light')
    setCurrent(0)
  }
  // O balão precisa ficar no <body>, na mesma camada do véu.
  const popupProps = { attach: () => document.body }
  const steps: GuideProps['steps'] = [
    { element: () => search.current as HTMLElement, title: 'Busque aqui', body: 'Encontre um projeto pelo nome.', placement: 'bottom', popupProps },
    { element: () => create.current as HTMLElement, title: 'Crie o primeiro', body: 'Comece um projeto em um clique.', placement: 'bottom', popupProps },
  ]

  return (
    <div ref={box} className="td-wide" style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <span className="row">
        <span ref={search}>
          <Button variant="outline" theme="default">
            Buscar
          </Button>
        </span>
        <span ref={create}>
          <Button>Novo projeto</Button>
        </span>
      </span>
      <Button variant="text" onClick={start}>
        Iniciar o passeio
      </Button>
      <Guide
        current={current}
        steps={steps}
        mode={v.mode as GuideProps['mode']}
        hideSkip={!v.skip}
        hidePrev={!v.prev}
        hideCounter={!v.counter}
        showOverlay={v.overlay as boolean}
        highlightPadding={v.padding ? 16 : 8}
        onChange={(next) => setCurrent(next)}
        onSkip={() => setCurrent(-1)}
        onFinish={() => setCurrent(-1)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('mode', 'Formato', 'popup', [['popup', 'Balão', 'Aponta para o elemento.'], ['dialog', 'Diálogo', 'No meio da tela.']], { prop: 'mode' }),
    bool('skip', 'Botão de pular', true, { prop: 'hideSkip' }),
    bool('prev', 'Botão de voltar', true, { prop: 'hidePrev' }),
    bool('counter', 'Contador', true, { prop: 'hideCounter' }),
    bool('overlay', 'Véu escuro', true, { prop: 'showOverlay' }),
    bool('padding', 'Destaque folgado', false, { prop: 'highlightPadding' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.mode)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Guide <b>apresenta o produto passo a passo</b>: para quem chega, numa novidade ou numa tarefa com etapas.</>}
      sections={[
        {
          title: 'Sempre dá para pular',
          good: { caption: 'O "Pular" fica à vista ao lado do "Próximo".', node: <span className="row"><Button size="small" theme="default">Pular</Button><Button size="small">Próximo</Button></span> },
          bad: { caption: 'Sem saída, a pessoa fica presa no passeio.', node: <span className="row"><Button size="small">Próximo</Button></span> },
        },
      ]}
      tips={['Uma ideia por passo, com pouco texto.', 'A diretriz pede no máximo 5 passos.', 'O véu cobre a página inteira: no site, o passeio escurece a área de trabalho toda.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Guide'],
      extraImports: [line("import { useRef, useState } from 'react'")],
      setup: lines('const [current, setCurrent] = useState(-1)', 'const target = useRef<HTMLSpanElement>(null)', "const steps = [{ element: () => target.current as HTMLElement, title: 'Busque aqui', body: 'Encontre um projeto pelo nome.' }]"),
      body: [
        line('<>'),
        line('  <span ref={target}><Button onClick={() => setCurrent(0)}>Iniciar o passeio</Button></span>'),
        ...jsx('Guide', [
          line('current={current}'),
          line('steps={steps}'),
          str('mode', v.mode, 'popup'),
          raw('skip', !v.skip, 'hideSkip'),
          raw('prev', !v.prev, 'hidePrev'),
          raw('counter', !v.counter, 'hideCounter'),
          raw('overlay', !v.overlay, 'showOverlay={false}'),
          raw('padding', v.padding, 'highlightPadding={16}'),
          line('onChange={(next) => setCurrent(next)}'),
          line('onSkip={() => setCurrent(-1)}'),
          line('onFinish={() => setCurrent(-1)}'),
        ]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<GuideProps>()([
    { name: 'steps', type: 'GuideStep[]', default: '—', description: 'Passos: element, title, body, placement, mode.' },
    { name: 'current', type: 'number', default: '—', description: 'Passo atual; -1 fecha (ou defaultCurrent).' },
    { name: 'mode', type: "'popup' | 'dialog'", default: "'popup'", description: 'Balão ou diálogo.' },
    { name: 'showOverlay', type: 'boolean', default: 'true', description: 'Véu ao redor.' },
    { name: 'highlightPadding', type: 'number', default: '8', description: 'Folga do destaque.' },
    { name: 'hideSkip', type: 'boolean', default: 'false', description: 'Esconde o "Pular".' },
    { name: 'hidePrev', type: 'boolean', default: 'false', description: 'Esconde o "Anterior".' },
    { name: 'hideCounter', type: 'boolean', default: 'false', description: 'Esconde o contador.' },
    { name: 'zIndex', type: 'number', default: '999999', description: 'Camada.' },
    { name: 'onChange', type: '(current, context) => void', default: '—', description: 'Trocou de passo.' },
    { name: 'onSkip', type: '(context) => void', default: '—', description: 'Pulou.' },
    { name: 'onFinish', type: '(context) => void', default: '—', description: 'Concluiu.' },
  ]),
}

export default doc
