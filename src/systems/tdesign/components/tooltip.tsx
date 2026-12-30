import { Button, Tooltip, type TooltipProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example } from '../kit'

const Demo = ({ values: v }: { values: Values }) => (
  <Tooltip
    content={String(v.content)}
    placement={v.placement as TooltipProps['placement']}
    theme={v.theme as TooltipProps['theme']}
    showArrow={v.arrow as boolean}
    trigger={v.trigger as TooltipProps['trigger']}
    delay={v.delay ? 500 : undefined}
    disabled={v.disabled as boolean}
  >
    <Button variant="outline" theme="default">
      Passe o mouse
    </Button>
  </Tooltip>
)

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Texto', 'Arquiva sem apagar', { prop: 'content' }),
    select('placement', 'Posição', 'top', [['top', 'Acima'], ['right', 'À direita'], ['bottom', 'Abaixo'], ['left', 'À esquerda'], ['top-left', 'Acima, à esquerda'], ['bottom-right', 'Abaixo, à direita']], { prop: 'placement' }),
    select('theme', 'Cor', 'default', [['default', 'Escura'], ['light', 'Clara'], ['primary', 'Marca'], ['success', 'Sucesso'], ['warning', 'Alerta'], ['danger', 'Perigo']], { prop: 'theme' }),
    choice('trigger', 'Abre com', 'hover', [['hover', 'Mouse em cima'], ['focus', 'Foco'], ['click', 'Clique']], { prop: 'trigger' }),
    bool('arrow', 'Seta', true, { prop: 'showArrow' }),
    bool('delay', 'Esperar 0,5 s', false, { prop: 'delay' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Tooltip <b>explica algo quando a pessoa passa o mouse</b>, sem ocupar lugar na tela.</>}
      sections={[
        {
          title: 'Frase curta',
          good: { caption: 'Uma explicação de uma linha.', node: <Tooltip content="Arquiva sem apagar" visible placement="bottom"><Button variant="outline" theme="default">Arquivar</Button></Tooltip> },
          bad: { caption: 'Parágrafo numa dica: some antes de ser lido.', node: <Tooltip visible placement="bottom" content="Ao arquivar, o item sai da lista principal, continua guardado por 90 dias, pode ser restaurado por quem tem permissão e depois disso é apagado de vez."><Button variant="outline" theme="default">Arquivar</Button></Tooltip> },
        },
      ]}
      tips={['A diretriz sugere no máximo três linhas.', 'Em formulários, a ajuda fica ao lado do título do campo.', 'Também serve para mostrar por inteiro um texto cortado.', 'Toque não tem mouse: não esconda ali algo essencial.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tooltip', 'Button'],
      body: jsx(
        'Tooltip',
        [
          str('content', v.content),
          str('placement', v.placement, 'top'),
          str('theme', v.theme, 'default'),
          str('trigger', v.trigger, 'hover'),
          raw('arrow', !v.arrow, 'showArrow={false}'),
          raw('delay', v.delay, 'delay={500}'),
          flag('disabled', v.disabled),
        ],
        [line('<Button>Passe o mouse</Button>')],
      ),
    }),
  props: propTable<TooltipProps>()([
    { name: 'content', type: 'TNode', default: '—', description: 'Texto da dica.' },
    { name: 'placement', type: 'PopupPlacement', default: "'top'", description: 'Onde aparece.' },
    { name: 'theme', type: "'default' | 'primary' | 'success' | 'danger' | 'warning' | 'light'", default: "'default'", description: 'Cor.' },
    { name: 'trigger', type: "'hover' | 'click' | 'focus' | 'context-menu' | 'mousedown'", default: "'hover'", description: 'O que abre.' },
    { name: 'showArrow', type: 'boolean', default: 'true', description: 'Seta.' },
    { name: 'delay', type: 'number | [abrir, fechar]', default: '—', description: 'Espera em ms.' },
    { name: 'duration', type: 'number', default: '—', description: 'Fecha sozinha depois desse tempo.' },
    { name: 'destroyOnClose', type: 'boolean', default: 'true', description: 'Desmonta ao fechar.' },
    disabledDoc,
  ]),
}

export default doc
