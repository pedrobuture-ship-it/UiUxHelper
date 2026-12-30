import { Button } from '@astryxdesign/core/Button'
import { Tooltip, type TooltipProps } from '@astryxdesign/core/Tooltip'
import { jsx, line, num, propTable, str } from '../../code'
import { choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Dica', 'Baixa a planilha do mês'),
    choice('placement', 'Lado', 'above', [['above', 'Acima'], ['below', 'Abaixo'], ['start', 'Antes'], ['end', 'Depois']]),
    choice('alignment', 'Alinhamento', 'center', [['start', 'Começo'], ['center', 'Centro'], ['end', 'Fim']]),
    range('delay', 'Espera (ms)', 200, [0, 1000, 100]),
  ],
  Preview: ({ values }) => (
    <Tooltip content={String(values.content)} placement={values.placement as TooltipProps['placement']} alignment={values.alignment as TooltipProps['alignment']} delay={Number(values.delay)}>
      <Button label="Exportar" />
    </Tooltip>
  ),
  Usage: () => (
    <Usage
      intro={<>Tooltip é uma <b>frase curta</b> que aparece ao apontar ou focar: nomear um botão só com ícone, mostrar um texto cortado.</>}
      sections={[
        {
          title: 'Curta e sem controles',
          good: { caption: 'Até umas duas linhas de texto simples.', node: <Tooltip content="Arquivar"><Button label="🗄" /></Tooltip> },
          bad: { caption: 'Parágrafos e links não cabem numa dica.', node: <Tooltip content="Ao arquivar, o item sai das listas, mas pode ser recuperado em Ajustes, na aba Arquivo, por qualquer administrador. Saiba mais no guia."><Button label="Arquivar?" /></Tooltip> },
        },
      ]}
      tips={['Informação essencial fica na tela.', 'Para conteúdo com que se interage, HoverCard ou Popover.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Tooltip'],
      body: jsx('Tooltip', [str('content', v.content), str('placement', v.placement, 'above'), str('alignment', v.alignment, 'center'), num('delay', v.delay, 200)], [line('<Button label="Exportar" />')]),
    }),
  props: propTable<TooltipProps>()([
    { name: 'content', type: 'ReactNode', default: '—', description: 'A dica.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O gatilho.' },
    { name: 'placement', type: "'above' | 'below' | 'start' | 'end'", default: "'above'", description: 'Lado.' },
    { name: 'alignment', type: "'start' | 'center' | 'end'", default: "'center'", description: 'Alinhamento.' },
    { name: 'delay', type: 'number', default: '200', description: 'Espera para abrir.' },
    { name: 'hideDelay', type: 'number', default: '0', description: 'Espera para fechar.' },
    { name: 'maxWidth', type: 'number | string', default: '300', description: 'Largura antes de quebrar.' },
    { name: 'touchTrigger', type: "'auto' | 'tap' | 'none'", default: "'auto'", description: 'No toque.' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Controlado.' },
  ]),
}

export default doc
