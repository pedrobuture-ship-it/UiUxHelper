import { Avatar } from '@astryxdesign/core/Avatar'
import { Badge } from '@astryxdesign/core/Badge'
import { Item, type ItemProps } from '@astryxdesign/core/Item'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Título', 'Ana Prado'),
    txt('description', 'Descrição', 'Enviou o comprovante do pedido 1041 e pediu a nota.'),
    choice('density', 'Densidade', 'balanced', [['compact', 'Compacta'], ['balanced', 'Média'], ['spacious', 'Folgada']]),
    choice('layout', 'Arranjo', 'stacked', [['stacked', 'Empilhado'], ['inline', 'Na linha']]),
    range('descriptionLines', 'Linhas da descrição', 1, [1, 3, 1]),
    bool('startContent', 'Avatar', true),
    bool('endContent', 'Selo no fim'),
    bool('onClick', 'Clicável', true),
    bool('isSelected', 'Selecionado'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="ax-narrow">
      <Item
        label={String(values.label)}
        description={String(values.description) || undefined}
        density={values.density as ItemProps['density']}
        layout={values.layout as ItemProps['layout']}
        descriptionLines={Number(values.descriptionLines)}
        startContent={values.startContent ? <Avatar name={String(values.label)} size="sm" /> : undefined}
        endContent={values.endContent ? <Badge label="Novo" variant="info" /> : undefined}
        onClick={values.onClick ? () => {} : undefined}
        isSelected={values.isSelected as boolean}
        isDisabled={values.isDisabled as boolean}
      />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Item é a <b>linha genérica</b>: algo no começo, título com descrição e algo no fim.</>}
      sections={[
        {
          title: 'Um alvo por linha',
          good: { caption: 'A linha inteira abre o detalhe.', node: <Item label="Pedido 1041" description="Entregue" onClick={() => {}} /> },
          bad: { caption: 'Link dentro de linha clicável cria dois alvos no mesmo lugar.', node: <Item label={<a href="#ax" onClick={(e) => e.preventDefault()}>Pedido 1041</a>} description="Linha clicável com link" onClick={() => {}} /> },
        },
      ]}
      tips={['Numa coleção, use List com ListItem.', 'Para trocar de vista, use a navegação.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Item', ...(v.startContent ? ['Avatar'] : []), ...(v.endContent ? ['Badge'] : [])],
      body: jsx('Item', [
        str('label', v.label),
        str('description', v.description, ''),
        str('density', v.density, 'balanced'),
        str('layout', v.layout, 'stacked'),
        num('descriptionLines', v.descriptionLines),
        flag('startContent', v.startContent, 'startContent={<Avatar name="Ana Prado" size="sm" />}'),
        flag('endContent', v.endContent, 'endContent={<Badge label="Novo" variant="info" />}'),
        flag('onClick', v.onClick, 'onClick={() => {}}'),
        flag('isSelected', v.isSelected),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<ItemProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto de apoio.' },
    { name: 'startContent', type: 'ReactNode', default: '—', description: 'Antes do texto.' },
    { name: 'endContent', type: 'ReactNode', default: '—', description: 'Depois do texto.' },
    { name: 'density', type: "'compact' | 'balanced' | 'spacious'", default: "'balanced'", description: 'Altura.' },
    { name: 'layout', type: "'stacked' | 'inline'", default: "'stacked'", description: 'Onde vai a descrição.' },
    { name: 'align', type: "'center' | 'start' | 'first-line'", default: "'center'", description: 'Alinhamento das pontas.' },
    { name: 'labelLines', type: 'number', default: '—', description: 'Corte do título.' },
    { name: 'descriptionLines', type: 'number', default: '—', description: 'Corte da descrição.' },
    { name: 'onClick', type: '(e) => void', default: '—', description: 'Torna a linha um botão.' },
    { name: 'href', type: 'string', default: '—', description: 'Torna a linha um link.' },
    { name: 'isSelected', type: 'boolean', default: 'false', description: 'Selecionado.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
