import { useState } from 'react'
import { SelectableCard, type SelectableCardProps } from '@astryxdesign/core/SelectableCard'
import { Text } from '@astryxdesign/core/Text'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [selected, setSelected] = useState(true)
  return (
    <div className="ax-narrow">
      <SelectableCard label="Seguro de entrega" isSelected={selected} onChange={setSelected} variant={values.variant as SelectableCardProps['variant']} elevation={values.elevation as SelectableCardProps['elevation']} isDisabled={values.isDisabled as boolean}>
        <Text type="label">Seguro de entrega</Text>
        <br />
        <Text type="supporting">R$ 4,90 por pedido</Text>
      </SelectableCard>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Fundo', 'default', [['default', 'Padrão'], ['muted', 'Suave'], ['blue', 'Azul']]),
    choice('elevation', 'Sombra', 'none', [['none', 'Nenhuma'], ['low', 'Baixa'], ['med', 'Média']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>SelectableCard é um cartão que <b>liga e desliga</b>, com borda de destaque quando marcado.</>}
      sections={[
        {
          title: 'Várias ou uma',
          good: { caption: 'Adicionais independentes: cada um é uma caixa de marcar.', node: <SelectableCard label="Embrulho" isSelected onChange={() => {}}><Text>Embrulho para presente</Text></SelectableCard> },
          bad: { caption: 'Para escolher só um, use SelectableCardGroup, não cartões soltos.', node: <SelectableCard label="Plano mensal (único)" isSelected={false} onChange={() => {}}><Text>Plano mensal OU anual</Text></SelectableCard> },
        },
      ]}
      tips={['Espaço ou Enter alternam.', 'O label é o nome que o leitor de tela fala.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['SelectableCard', 'Text'],
      extraImports: [useStateImport],
      setup: ['const [selected, setSelected] = useState(true)', ''],
      body: jsx(
        'SelectableCard',
        [line('label="Seguro de entrega"'), line('isSelected={selected}'), line('onChange={setSelected}'), str('variant', v.variant, 'default'), str('elevation', v.elevation, 'none'), flag('isDisabled', v.isDisabled)],
        [line('<Text>Seguro de entrega</Text>')],
      ),
    }),
  props: propTable<SelectableCardProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome da caixa.' },
    { name: 'isSelected', type: 'boolean', default: '—', description: 'Marcado.' },
    { name: 'onChange', type: '(isSelected) => void', default: '—', description: 'Ao alternar.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '4', description: 'Espaço interno.' },
    { name: 'variant', type: "'default' | 'muted' | cores", default: "'default'", description: 'Fundo.' },
  ]),
}

export default doc
