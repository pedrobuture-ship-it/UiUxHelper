import { InfoCircleOutlined } from '@ant-design/icons'
import { Button, Tooltip, type TooltipProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'
import { placementControl } from '../placements'

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Texto', 'Baixar relatório em PDF'),
    placementControl(),
    choice('arrow', 'Seta', 'yes', [
      ['yes', 'Sim'],
      ['center', 'No centro', 'Aponta para o meio do elemento.'],
      ['no', 'Não'],
    ]),
    select('color', 'Cor', '', [['', 'Padrão'], ['blue', 'Azul'], ['green', 'Verde'], ['red', 'Vermelho']]),
    bool('open', 'Manter aberto', false, { hint: 'Só para ver aqui; em produção, deixe o mouse e o foco decidirem.' }),
  ],
  Preview: ({ values: v }) => (
    <Tooltip
      key={String(v.open)}
      title={String(v.title)}
      placement={v.placement as TooltipProps['placement']}
      arrow={v.arrow === 'no' ? false : v.arrow === 'center' ? { pointAtCenter: true } : true}
      color={(v.color as string) || undefined}
      trigger={['hover', 'focus']}
      open={v.open ? true : undefined}
    >
      <Button icon={<InfoCircleOutlined />}>Relatório</Button>
    </Tooltip>
  ),
  Usage: () => (
    <Usage
      intro={<>Texto curto que aparece ao passar o mouse ou focar, para <b>explicar</b> um botão ou termo. Substitui o atributo title do HTML.</>}
      sections={[
        {
          title: 'O que cabe',
          good: { caption: 'Uma frase curta que complementa.', node: <p>"Baixar em PDF"</p> },
          bad: { caption: 'Links, botões ou informação essencial: no toque a dica pode nem aparecer.', node: <p>Regras do contrato com link dentro</p> },
        },
      ]}
      tips={['Em botão só de ícone, mantenha também o aria-label.', 'Elemento desativado não recebe o mouse: explique o motivo fora da dica.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Tooltip'],
      extraImports: [icons('InfoCircleOutlined')],
      body: jsx(
        'Tooltip',
        [
          str('title', v.title, ''),
          str('placement', v.placement, 'top'),
          v.arrow === 'no' && { key: 'arrow', text: 'arrow={false}' },
          v.arrow === 'center' && { key: 'arrow', text: 'arrow={{ pointAtCenter: true }}' },
          str('color', v.color, ''),
          line("trigger={['hover', 'focus']}"),
          flag('open', v.open),
        ],
        lines('<Button icon={<InfoCircleOutlined />}>Relatório</Button>'),
      ),
    }),
  props: propTable<TooltipProps>()([
    { name: 'title', type: 'ReactNode | () => ReactNode', default: '—', description: 'O texto.' },
    { name: 'placement', type: '12 posições', default: "'top'", description: 'Lado e alinhamento.' },
    { name: 'arrow', type: 'boolean | { pointAtCenter }', default: 'true', description: 'Seta.' },
    { name: 'color', type: 'string', default: '—', description: 'Cor do fundo.' },
    { name: 'trigger', type: "'hover' | 'focus' | 'click' | lista", default: "'hover'", description: 'O que abre.' },
    { name: 'mouseEnterDelay', type: 'number', default: '0.1', description: 'Espera para abrir (s).' },
    { name: 'open', type: 'boolean', default: '—', description: 'Controla a abertura.' },
  ]),
}

export default doc
