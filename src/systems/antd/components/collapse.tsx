import { Button, Collapse, type CollapseProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines, plainSizeControl, sizeDoc } from '../kit'

const doc: ComponentDoc = {
  controls: [
    bool('accordion', 'Sanfona', false, { hint: 'Só um painel aberto por vez.' }),
    bool('bordered', 'Com borda', true),
    bool('ghost', 'Fantasma', false, { hint: 'Sem borda nem fundo.' }),
    plainSizeControl(),
    choice('expandIconPlacement', 'Lado da seta', 'start', [['start', 'Início'], ['end', 'Fim']]),
    choice('collapsible', 'O que abre', 'header', [
      ['header', 'Cabeçalho'],
      ['icon', 'Só a seta'],
    ]),
    bool('extra', 'Ação no cabeçalho', false, { prop: 'items.extra' }),
  ],
  Preview: ({ values: v }) => (
    <div className="an-wide">
      <Collapse
        key={`${v.accordion}`}
        accordion={v.accordion as boolean}
        bordered={v.bordered as boolean}
        ghost={v.ghost as boolean}
        size={v.size as CollapseProps['size']}
        expandIconPlacement={v.expandIconPlacement as CollapseProps['expandIconPlacement']}
        collapsible={v.collapsible as CollapseProps['collapsible']}
        defaultActiveKey={['prazo']}
        items={[
          { key: 'prazo', label: 'Qual é o prazo de entrega?', children: 'De três a sete dias úteis, conforme a cidade.' },
          { key: 'troca', label: 'Como trocar um produto?', children: 'Abra um pedido de troca em até sete dias.' },
          { key: 'nota', label: 'Onde fica a nota fiscal?', children: 'Vai por e-mail e fica nos detalhes do pedido.' },
        ].map((item) => ({ ...item, extra: v.extra ? <Button size="small" type="link" onClick={(e) => e.stopPropagation()}>Copiar</Button> : undefined }))}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Guarda blocos de conteúdo sob títulos que abrem e fecham, para a página ficar limpa.</>}
      sections={[
        {
          title: 'Título que informa',
          good: { caption: 'Pela pergunta se sabe o que há dentro.', node: <Collapse size="small" items={[{ key: '1', label: 'Como cancelar a assinatura?', children: 'Em Conta.' }]} /> },
          bad: { caption: '"Mais informações" obriga a abrir para descobrir.', node: <Collapse size="small" items={[{ key: '1', label: 'Mais informações', children: 'Cancelamento.' }]} /> },
        },
      ]}
      tips={['Não esconda o que quase todos precisam ler.', 'Monte com items; Collapse.Panel está obsoleto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Collapse'],
      setup: [
        line('const items = [', 'extra'),
        line(`  { key: 'prazo', label: 'Qual é o prazo?', children: 'De três a sete dias úteis.'${v.extra ? ", extra: 'Frete'" : ''} },`, 'extra'),
        ...lines("  { key: 'troca', label: 'Como trocar?', children: 'Abra um pedido em até sete dias.' },", ']', ''),
      ],
      body: jsx('Collapse', [
        flag('accordion', v.accordion),
        !v.bordered && { key: 'bordered', text: 'bordered={false}' },
        flag('ghost', v.ghost),
        str('size', v.size, 'medium'),
        str('expandIconPlacement', v.expandIconPlacement, 'start'),
        str('collapsible', v.collapsible, 'header'),
        line("defaultActiveKey={['prazo']}"),
        line('items={items}'),
      ]),
    }),
  props: propTable<CollapseProps>()([
    { name: 'items', type: '{ key, label, children, extra, showArrow }[]', default: '—', description: 'Os painéis.' },
    { name: 'activeKey', type: 'string | string[]', default: '—', description: 'Painéis abertos, controlado.' },
    { name: 'defaultActiveKey', type: 'string | string[]', default: '—', description: 'Abertos no início.' },
    { name: 'accordion', type: 'boolean', default: 'false', description: 'Um por vez.' },
    { name: 'bordered', type: 'boolean', default: 'true', description: 'Moldura.' },
    { name: 'ghost', type: 'boolean', default: 'false', description: 'Transparente.' },
    { name: 'expandIconPlacement', type: "'start' | 'end'", default: "'start'", description: 'Lado da seta.' },
    { name: 'collapsible', type: "'header' | 'icon' | 'disabled'", default: '—', description: 'Área que abre.' },
    { name: 'destroyOnHidden', type: 'boolean', default: 'false', description: 'Remove o conteúdo ao fechar.' },
    sizeDoc,
    { name: 'onChange', type: '(chaves) => void', default: '—', description: 'Abriu ou fechou.' },
  ]),
}

export default doc
