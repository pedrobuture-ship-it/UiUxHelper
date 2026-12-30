import { Button, DialogTrigger, Popover, Switch } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const body = style({ display: 'flex', flexDirection: 'column', gap: 16 })

type PopoverDialogProps = ComponentProps<typeof Popover>

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <DialogTrigger>
      <Button variant="secondary">Exibição</Button>
      <Popover size={(v.size ?? 'S') as 'S'} placement={(v.placement ?? 'bottom') as PopoverDialogProps['placement']} hideArrow={v.hideArrow as boolean}>
        <div className={body}>
          <Switch defaultSelected>Mostrar grade</Switch>
          <Switch>Mostrar réguas</Switch>
        </div>
      </Popover>
    </DialogTrigger>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Largura', 'S', [['S', 'P'], ['M', 'M'], ['L', 'G']]),
    choice('placement', 'Posição', 'bottom', [['bottom', 'Abaixo'], ['top', 'Acima'], ['start', 'Antes'], ['end', 'Depois']]),
    bool('hideArrow', 'Sem bico'),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Popover é um <b>painel pequeno preso a um botão</b>, para opções ou detalhes de passagem. Fecha ao clicar fora.
        </>
      }
      sections={[
        {
          title: 'O que cabe',
          good: { caption: 'Poucas opções ligadas ao botão que abriu.', node: <Demo v={{}} /> },
          bad: { caption: 'Um formulário longo num painel que fecha com um clique fora se perde fácil.', node: <span>Cadastro inteiro num popover</span> },
        },
      ]}
      tips={['Deixe o bico quando não for óbvio de onde o painel saiu.', 'Em telas pequenas, conteúdo grande pede outro formato.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'DialogTrigger', 'Popover', 'Switch'],
      body: jsx(
        'DialogTrigger',
        [],
        [
          line('<Button variant="secondary">Exibição</Button>'),
          ...jsx('Popover', [str('size', v.size, ''), str('placement', v.placement, 'bottom'), flag('hideArrow', v.hideArrow)], [
            line("<div className={style({ display: 'flex', flexDirection: 'column', gap: 16 })}>"),
            line('  <Switch defaultSelected>Mostrar grade</Switch>'),
            line('  <Switch>Mostrar réguas</Switch>'),
            line('</div>'),
          ]),
        ],
      ),
    }),
  props: propTable<PopoverDialogProps>()([
    { name: 'size', type: "'S' | 'M' | 'L'", default: '—', description: 'Largura; sem ele, segue o conteúdo.' },
    { name: 'placement', type: 'Placement', default: "'bottom'", description: 'Lado em que abre.' },
    { name: 'hideArrow', type: 'boolean', default: 'false', description: 'Sem o bico.' },
    { name: 'shouldFlip', type: 'boolean', default: 'true', description: 'Vira para o outro lado se não couber.' },
    { name: 'offset', type: 'number', default: '8', description: 'Distância do botão.' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Aberto (controlado).' },
    { name: 'onOpenChange', type: '(isOpen: boolean) => void', default: '—', description: 'Chamado ao abrir ou fechar.' },
  ]),
}

export default doc
