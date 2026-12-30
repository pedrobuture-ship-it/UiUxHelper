import { Divider, type DividerProps } from 'tdesign-react'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Direção', 'horizontal', [['horizontal', 'Horizontal', 'Separa blocos.'], ['vertical', 'Vertical', 'Separa itens numa linha.']]),
    txt('label', 'Texto na linha', 'Dados de entrega', { prop: 'children', hint: 'Só na horizontal; deixe vazio para a linha limpa.' }),
    choice('align', 'Posição do texto', 'center', [['left', 'Esquerda'], ['center', 'Centro'], ['right', 'Direita']]),
    bool('dashed', 'Tracejado'),
  ],
  Preview: ({ values: v }) =>
    v.layout === 'vertical' ? (
      <span>
        Pedidos
        <Divider layout="vertical" dashed={v.dashed as boolean} />
        Faturas
        <Divider layout="vertical" dashed={v.dashed as boolean} />
        Ajuda
      </span>
    ) : (
      <div className="td-wide">
        <p style={{ margin: 0 }}>Itens do pedido</p>
        <Divider align={v.align as DividerProps['align']} dashed={v.dashed as boolean}>
          {String(v.label) || undefined}
        </Divider>
        <p style={{ margin: 0 }}>Endereço e prazo</p>
      </div>
    ),
  Usage: () => (
    <Usage
      intro={<>Divider separa <b>seções de texto</b> ou itens em linha quando o espaço em branco não dá conta.</>}
      sections={[
        {
          title: 'Só quando ajuda',
          good: { caption: 'Uma linha entre dois assuntos diferentes.', node: <div><span>Perfil</span><Divider /><span>Cobrança</span></div> },
          bad: { caption: 'Linha entre cada item vira grade e cansa.', node: <div><span>Nome</span><Divider /><span>E-mail</span><Divider /><span>Telefone</span></div> },
        },
      ]}
      tips={['Se um subtítulo ou o espaçamento já separam, dispense a linha.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Divider'],
      body:
        v.layout === 'vertical'
          ? lines('<span>', '  Pedidos', [`  <Divider layout="vertical"${v.dashed ? ' dashed' : ''} />`, 'layout'], '  Faturas', '</span>')
          : jsx('Divider', [str('align', v.align, 'center'), flag('dashed', v.dashed)], v.label ? [text('label', v.label)] : undefined),
    }),
  props: propTable<DividerProps>()([
    { name: 'layout', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção da linha.' },
    { name: 'align', type: "'left' | 'center' | 'right'", default: "'center'", description: 'Onde o texto fica.' },
    { name: 'dashed', type: 'boolean', default: 'false', description: 'Linha tracejada.' },
    { name: 'size', type: 'string | number', default: '—', description: 'Espaço em volta.' },
    { name: 'children', type: 'TNode', default: '—', description: 'Texto no meio da linha (também como content).' },
  ]),
}

export default doc
