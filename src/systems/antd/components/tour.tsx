import { Button, Space, Tour, type TourProps } from 'antd'
import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useOverlayHost } from '../../overlay'
import { landscape } from '../art'
import { example, lines } from '../kit'

function Demo({ values: v }: { values: Values }) {
  const [open, setOpen] = useState(false)
  const save = useRef<HTMLButtonElement>(null)
  const send = useRef<HTMLButtonElement>(null)
  // O Tour mede o alvo em coordenadas da tela e não lê o getPopupContainer do ConfigProvider. Para ficar preso
  // à janela e apontar para o lugar certo, vai numa caixa dentro dela que coincide com a tela.
  const host = useOverlayHost()
  const [box, setBox] = useState<HTMLDivElement | null>(null)
  const [corner, setCorner] = useState({ x: 0, y: 0 })
  const start = () => {
    const area = host?.getBoundingClientRect()
    if (area) setCorner({ x: area.left, y: area.top })
    setOpen(true)
  }
  const steps: TourProps['steps'] = [
    {
      title: 'Salvar rascunho',
      description: 'Guarda o texto para continuar depois.',
      cover: v.cover ? <img src={landscape('#bfdbfe', '#1d4ed8', '#fde047')} alt="Ilustração do rascunho" style={{ height: 90, objectFit: 'cover' }} /> : undefined,
      target: () => save.current!,
    },
    { title: 'Enviar', description: 'Manda para quem vai aprovar.', target: () => send.current! },
    { title: 'Pronto', description: 'Sem alvo, o passo aparece no meio da tela.', target: null },
  ]
  return (
    <>
      <Space wrap>
        <Button onClick={start}>Começar o tour</Button>
        <Button ref={save}>Salvar</Button>
        <Button ref={send} type="primary">Enviar</Button>
      </Space>
      <Tour
        open={open}
        onClose={() => setOpen(false)}
        steps={steps}
        getPopupContainer={box ? () => box : undefined}
        type={v.type as TourProps['type']}
        mask={v.mask as boolean}
        arrow={v.arrow as boolean}
        disabledInteraction={v.disabledInteraction as boolean}
      />
      {host &&
        createPortal(
          <div ref={setBox} style={{ position: 'absolute', left: -corner.x, top: -corner.y, width: '100vw', height: '100vh', transform: 'translate(0)', pointerEvents: 'none' }} />,
          host,
        )}
    </>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Estilo', 'default', [['default', 'Padrão'], ['primary', 'Cor principal']]),
    bool('mask', 'Escurecer o resto', true),
    bool('arrow', 'Seta', true),
    bool('cover', 'Imagem no primeiro passo', false, { prop: 'steps.cover' }),
    bool('disabledInteraction', 'Travar o destaque', false, { hint: 'Impede clicar no elemento apontado durante o tour.' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Apresenta o produto <b>passo a passo</b>, apontando cada parte da tela.</>}
      sections={[
        {
          title: 'Com moderação',
          good: { caption: 'Três passos sobre o que mudou, começados por um botão ou na primeira visita.', node: <p>"Conheça a nova busca"</p> },
          bad: { caption: 'Quinze passos obrigatórios toda vez que se entra.', node: <p>Tour que volta sempre</p> },
        },
      ]}
      tips={['Deixe sempre um jeito de sair.', 'Lembre que a pessoa já viu, para não repetir.', 'O Tour não segue o getPopupContainer do ConfigProvider: para montá-lo dentro de um contêiner, passe a prop.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Tour'],
      extraImports: [line("import { useRef, useState } from 'react'")],
      setup: [
        ...lines('const [open, setOpen] = useState(false)', 'const save = useRef<HTMLButtonElement>(null)', 'const steps = ['),
        v.cover
          ? line("  { title: 'Salvar', description: 'Guarda o texto.', cover: <img src=\"/rascunho.png\" alt=\"\" />, target: () => save.current! },", 'cover')
          : line("  { title: 'Salvar', description: 'Guarda o texto.', target: () => save.current! },"),
        ...lines("  { title: 'Pronto', description: 'Sem alvo, fica no centro.' },", ']', ''),
      ],
      body: [
        line('<>'),
        line('  <Button ref={save} onClick={() => setOpen(true)}>Começar o tour</Button>'),
        ...jsx('Tour', [
          line('open={open}'),
          line('onClose={() => setOpen(false)}'),
          line('steps={steps}'),
          str('type', v.type, 'default'),
          !v.mask && { key: 'mask', text: 'mask={false}' },
          !v.arrow && { key: 'arrow', text: 'arrow={false}' },
          flag('disabledInteraction', v.disabledInteraction),
        ]).map((l) => ({ ...l, text: `  ${l.text}` })),
        line('</>'),
      ],
    }),
  props: propTable<TourProps>()([
    { name: 'steps', type: '{ target, title, description, cover, placement }[]', default: '—', description: 'Os passos.' },
    { name: 'open', type: 'boolean', default: '—', description: 'Aberto.' },
    { name: 'current', type: 'number', default: '—', description: 'Passo atual, controlado.' },
    { name: 'type', type: "'default' | 'primary'", default: "'default'", description: 'Cor do cartão.' },
    { name: 'mask', type: 'boolean | objeto', default: 'true', description: 'Fundo escurecido.' },
    { name: 'arrow', type: 'boolean | { pointAtCenter }', default: 'true', description: 'Seta.' },
    { name: 'disabledInteraction', type: 'boolean', default: 'false', description: 'Bloqueia o alvo.' },
    { name: 'onClose', type: '(passo) => void', default: '—', description: 'Fechou.' },
    { name: 'onFinish', type: '() => void', default: '—', description: 'Chegou ao fim.' },
    { name: 'getPopupContainer', type: '(nó) => HTMLElement', default: 'body', description: 'Onde o tour é montado.' },
  ]),
}

export default doc
