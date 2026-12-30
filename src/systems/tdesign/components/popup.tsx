import { Button, Popup, type PopupProps } from 'tdesign-react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example } from '../kit'

const content = (
  <div style={{ width: 200 }}>
    <b>Ana Lima</b>
    <p style={{ margin: '4px 0' }}>Design de produto. Responde em até um dia.</p>
    <Button size="small" variant="text">
      Ver perfil
    </Button>
  </div>
)

const box = <span style={{ display: 'inline-block', padding: '8px 12px', borderRadius: 6, boxShadow: 'var(--td-shadow-2)', background: 'var(--td-bg-color-container)' }}>Detalhes</span>

const Demo = ({ values: v }: { values: Values }) => (
  <Popup
    content={content}
    trigger={v.trigger as PopupProps['trigger']}
    placement={v.placement as PopupProps['placement']}
    showArrow={v.arrow as boolean}
    delay={v.delay ? 500 : undefined}
    destroyOnClose={v.destroy as boolean}
    disabled={v.disabled as boolean}
  >
    <Button variant="outline" theme="default">
      Ana Lima
    </Button>
  </Popup>
)

const doc: ComponentDoc = {
  controls: [
    choice('trigger', 'Abre com', 'click', [['click', 'Clique'], ['hover', 'Mouse em cima'], ['focus', 'Foco'], ['context-menu', 'Botão direito']], { prop: 'trigger' }),
    select('placement', 'Posição', 'bottom', [['top', 'Acima'], ['bottom', 'Abaixo'], ['left', 'Esquerda'], ['right', 'Direita'], ['bottom-left', 'Abaixo, à esquerda'], ['top-right', 'Acima, à direita']], { prop: 'placement' }),
    bool('arrow', 'Seta', true, { prop: 'showArrow' }),
    bool('delay', 'Esperar 0,5 s', false, { prop: 'delay' }),
    bool('destroy', 'Desmontar ao fechar', false, { prop: 'destroyOnClose' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo key={String(values.trigger)} values={values} />,
  Usage: () => (
    <Usage
      intro={<>Popup é a <b>camada flutuante presa a um elemento</b>, base de dicas, menus e seletores. Ela não obriga a responder.</>}
      sections={[
        {
          title: 'Sem tapar o gatilho',
          good: { caption: 'O balão abre ao lado do botão que o chamou.', node: <span className="row"><Button variant="outline" theme="default">Ver</Button>{box}</span> },
          bad: { caption: 'Se cobrir o botão, não dá para fechar nem saber de onde veio.', node: <div style={{ position: 'relative', width: 120, height: 40 }}><Button variant="outline" theme="default">Ver</Button><span style={{ position: 'absolute', top: 4, left: 10 }}>{box}</span></div> },
        },
      ]}
      tips={['A sombra separa o balão do que está embaixo.', 'Se precisa interromper e exigir resposta, é caso de Dialog.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Popup'],
      body: jsx(
        'Popup',
        [
          line('content={<div>Design de produto. Responde em até um dia.</div>}'),
          str('trigger', v.trigger, 'hover'),
          str('placement', v.placement, 'top'),
          flag('arrow', v.arrow, 'showArrow'),
          raw('delay', v.delay, 'delay={500}'),
          raw('destroy', v.destroy, 'destroyOnClose'),
          flag('disabled', v.disabled),
        ],
        [line('<Button variant="outline">Ana Lima</Button>')],
      ),
    }),
  props: propTable<PopupProps>()([
    { name: 'content', type: 'TNode', default: '—', description: 'Conteúdo do balão.' },
    { name: 'trigger', type: "'hover' | 'click' | 'focus' | 'mousedown' | 'context-menu'", default: "'hover'", description: 'O que abre.' },
    { name: 'placement', type: 'PopupPlacement', default: "'top'", description: 'Onde abre.' },
    { name: 'showArrow', type: 'boolean', default: 'false', description: 'Seta.' },
    { name: 'delay', type: 'number | [abrir, fechar]', default: '—', description: 'Espera em ms.' },
    { name: 'visible', type: 'boolean', default: '—', description: 'Controle externo (ou defaultVisible).' },
    { name: 'destroyOnClose', type: 'boolean', default: 'false', description: 'Desmonta ao fechar.' },
    { name: 'attach', type: 'AttachNode', default: "'body'", description: 'Onde montar.' },
    { name: 'zIndex', type: 'number', default: '—', description: 'Camada.' },
    disabledDoc,
    { name: 'onVisibleChange', type: '(visible, context) => void', default: '—', description: 'Abriu ou fechou.' },
  ]),
}

export default doc
