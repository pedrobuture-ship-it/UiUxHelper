import { CommentOutlined, PlusOutlined, QuestionCircleOutlined, SettingOutlined } from '@ant-design/icons'
import { FloatButton, type FloatButtonProps, type GetProps } from 'antd'
import { useRef } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons, lines } from '../kit'

const props = (v: Values): FloatButtonProps => ({
  type: v.type as FloatButtonProps['type'],
  shape: v.shape as FloatButtonProps['shape'],
  disabled: v.disabled as boolean,
})

const place = { insetInlineEnd: 20, bottom: 20 }

function Demo({ values: v }: { values: Values }) {
  const scroller = useRef<HTMLDivElement>(null)

  if (v.mode === 'backtop') {
    return (
      <div className="an-box">
        <div ref={scroller} style={{ height: '100%', overflow: 'auto', padding: 12 }}>
          {Array.from({ length: 30 }, (_, i) => (
            <p key={i} style={{ margin: '0 0 8px' }}>
              Item {i + 1}: role até aparecer o botão.
            </p>
          ))}
        </div>
        <FloatButton.BackTop {...props(v)} style={place} target={() => scroller.current!} visibilityHeight={Number(v.visibilityHeight)} />
      </div>
    )
  }

  return (
    <div className="an-box">
      {v.mode === 'single' ? (
        <FloatButton
          {...props(v)}
          style={place}
          icon={<QuestionCircleOutlined />}
          content={String(v.content) || undefined}
          tooltip={String(v.tooltip) || undefined}
          badge={v.badge ? { count: 5 } : undefined}
          aria-label="Ajuda"
        />
      ) : (
        <FloatButton.Group
          shape={v.shape as FloatButtonProps['shape']}
          style={place}
          {...(v.mode === 'menu'
            ? { type: v.type as FloatButtonProps['type'], trigger: v.trigger as 'click' | 'hover', placement: v.placement as 'top', icon: <PlusOutlined />, 'aria-label': 'Abrir ações' }
            : {})}
        >
          <FloatButton icon={<QuestionCircleOutlined />} aria-label="Ajuda" />
          <FloatButton icon={<CommentOutlined />} aria-label="Comentários" />
          <FloatButton icon={<SettingOutlined />} aria-label="Ajustes" />
        </FloatButton.Group>
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    select('mode', 'Modo', 'single', [
      ['single', 'Um botão', 'Uma ação global, sempre à mão.'],
      ['group', 'Grupo fixo', 'Algumas ações relacionadas, todas visíveis.'],
      ['menu', 'Grupo que abre', 'As ações ficam guardadas até o clique ou o mouse.'],
      ['backtop', 'Voltar ao topo', 'Só aparece depois de rolar bastante.'],
    ]),
    choice('type', 'Tipo', 'default', [
      ['default', 'Padrão'],
      ['primary', 'Principal'],
    ]),
    choice('shape', 'Formato', 'circle', [
      ['circle', 'Círculo'],
      ['square', 'Quadrado', 'Aceita melhor um texto curto junto do ícone.'],
    ]),
    txt('content', 'Texto no botão', '', { hint: 'Só no modo "Um botão". Use o formato quadrado.' }),
    txt('tooltip', 'Dica', 'Ajuda', { hint: 'Só no modo "Um botão".' }),
    bool('badge', 'Contador', false, { hint: 'Só no modo "Um botão".' }),
    choice(
      'trigger',
      'Abre com',
      'click',
      [
        ['click', 'Clique'],
        ['hover', 'Mouse'],
      ],
      { hint: 'No modo "Grupo que abre".' },
    ),
    choice('placement', 'Para onde abre', 'top', [
      ['top', 'Cima'],
      ['left', 'Esquerda'],
      ['right', 'Direita'],
      ['bottom', 'Baixo'],
    ]),
    range('visibilityHeight', 'Rolagem para aparecer', 100, [0, 300, 50], { hint: 'No modo "Voltar ao topo". O padrão da biblioteca é 400.' }),
    bool('disabled', 'Desativado', false, { hint: 'Nos modos de um botão só.' }),
  ],
  Preview: ({ values }) => <Demo key={String(values.mode)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Botão que <b>flutua</b> sobre a página, para funções que valem no site inteiro e precisam estar à vista em qualquer ponto
          da rolagem.
        </>
      }
      sections={[
        {
          title: 'O que colocar nele',
          good: { caption: 'Ajuda, contato ou voltar ao topo: servem em qualquer tela.', node: <p>Abrir o atendimento</p> },
          bad: { caption: 'Salvar um formulário é ação daquela tela, não do site.', node: <p>Salvar cadastro</p> },
        },
      ]}
      tips={['Sem texto visível, dê um aria-label.', 'Não cubra conteúdo importante: ele fica por cima de tudo.']}
    />
  ),
  code: (v) => {
    if (v.mode === 'backtop') {
      return example({
        imports: ['FloatButton'],
        body: jsx('FloatButton.BackTop', [str('type', v.type, 'default'), str('shape', v.shape, 'circle'), num('visibilityHeight', v.visibilityHeight, 400), flag('disabled', v.disabled)]),
      })
    }
    if (v.mode === 'single') {
      return example({
        imports: ['FloatButton'],
        extraImports: [icons('QuestionCircleOutlined')],
        body: jsx('FloatButton', [
          str('type', v.type, 'default'),
          str('shape', v.shape, 'circle'),
          { text: 'icon={<QuestionCircleOutlined />}' },
          str('content', v.content, ''),
          str('tooltip', v.tooltip, ''),
          !!v.badge && { key: 'badge', text: 'badge={{ count: 5 }}' },
          flag('disabled', v.disabled),
          { text: 'aria-label="Ajuda"' },
        ]),
      })
    }
    const menu = v.mode === 'menu'
    return example({
      imports: ['FloatButton'],
      extraImports: [icons('CommentOutlined', menu && 'PlusOutlined', 'QuestionCircleOutlined', 'SettingOutlined')],
      body: jsx(
        'FloatButton.Group',
        [
          menu && { key: 'trigger', text: `trigger="${v.trigger}"` },
          menu && str('type', v.type, 'default'),
          str('shape', v.shape, 'circle'),
          menu && str('placement', v.placement, 'top'),
          menu && { text: 'icon={<PlusOutlined />}' },
          menu && { text: 'aria-label="Abrir ações"' },
        ],
        [
          ...lines('<FloatButton icon={<QuestionCircleOutlined />} aria-label="Ajuda" />', '<FloatButton icon={<CommentOutlined />} aria-label="Comentários" />'),
          line('<FloatButton icon={<SettingOutlined />} aria-label="Ajustes" />'),
        ],
      ),
    })
  },
  props: propTable<GetProps<typeof FloatButton>>()([
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone do botão.' },
    { name: 'content', type: 'ReactNode', default: '—', description: 'Texto junto do ícone.' },
    { name: 'tooltip', type: 'ReactNode | TooltipProps', default: '—', description: 'Dica ao passar o mouse.' },
    { name: 'type', type: "'default' | 'primary'", default: "'default'", description: 'Ênfase.' },
    { name: 'shape', type: "'circle' | 'square'", default: "'circle'", description: 'Formato.' },
    { name: 'badge', type: 'BadgeProps', default: '—', description: 'Selo ou contador no canto.' },
    { name: 'href', type: 'string', default: '—', description: 'Transforma em link.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'onClick', type: '(event) => void', default: '—', description: 'Chamado ao clicar.' },
  ]),
}

export default doc
