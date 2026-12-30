import { useState } from 'react'
import { SelectableCard } from '@astryxdesign/core/SelectableCard'
import { SelectableCardGroup, type SelectableCardGroupProps } from '@astryxdesign/core/SelectableCardGroup'
import { Text } from '@astryxdesign/core/Text'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const plans = ['Grátis', 'Equipe', 'Empresa']

function Demo({ values }: { values: Values }) {
  const [one, setOne] = useState<string | null>('Equipe')
  const [many, setMany] = useState<ReadonlyArray<string>>(['Equipe'])
  const common = {
    label: 'Plano',
    description: values.description ? 'Dá para trocar depois.' : undefined,
    orientation: values.orientation as 'horizontal' | 'vertical',
    isDisabled: values.isDisabled as boolean,
    children: plans.map((p) => (
      <SelectableCard key={p} value={p} label={p} width={values.orientation === 'vertical' ? undefined : 130}>
        <Text>{p}</Text>
      </SelectableCard>
    )),
  }
  return (
    <div className="ax-wide">
      {values.type === 'multiple' ? (
        <SelectableCardGroup {...common} type="multiple" value={many} onChange={setMany} />
      ) : values.type === 'singleClearable' ? (
        <SelectableCardGroup {...common} type="singleClearable" value={one} onChange={setOne} />
      ) : (
        <SelectableCardGroup {...common} value={one} onChange={setOne} />
      )}
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Escolha', 'single', [['single', 'Uma'], ['singleClearable', 'Uma ou nenhuma'], ['multiple', 'Várias']]),
    choice('orientation', 'Arranjo', 'horizontal', [['horizontal', 'Em linha'], ['vertical', 'Em coluna']]),
    bool('description', 'Explicação', true),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>SelectableCardGroup é uma <b>escolha entre poucas opções ricas</b> em cartões: plano, aparência, leiaute.</>}
      sections={[
        {
          title: 'Sem controles dentro',
          good: { caption: 'O cartão inteiro é o alvo.', node: <div>[ Claro ] [ Escuro ] [ Automático ]</div> },
          bad: { caption: 'Botão ou link dentro do cartão disputa o clique.', node: <div>[ Plano X · ver detalhes → ]</div> },
        },
      ]}
      tips={['Com um padrão sensato, comece com ele marcado.', 'Para navegar, use ClickableCard.']}
    />
  ),
  code: (v) => {
    const many = v.type === 'multiple'
    return example({
      imports: ['SelectableCard', 'SelectableCardGroup'],
      extraImports: [useStateImport],
      setup: [line(many ? "const [value, setValue] = useState<ReadonlyArray<string>>(['Equipe'])" : "const [value, setValue] = useState<string | null>('Equipe')", 'type'), ''],
      body: jsx(
        'SelectableCardGroup',
        [line('label="Plano"'), str('type', v.type, 'single'), line('value={value}'), line('onChange={setValue}'), str('orientation', v.orientation, 'horizontal'), flag('description', v.description, 'description="Dá para trocar depois."'), flag('isDisabled', v.isDisabled)],
        [line('<SelectableCard value="Grátis" label="Grátis">Grátis</SelectableCard>'), line('<SelectableCard value="Equipe" label="Equipe">Equipe</SelectableCard>')],
      ),
    })
  },
  props: propTable<SelectableCardGroupProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome do grupo.' },
    { name: 'type', type: "'single' | 'singleClearable' | 'multiple'", default: "'single'", description: 'Quantas podem.' },
    { name: 'value', type: 'string | string[]', default: '—', description: 'Escolha atual.' },
    { name: 'onChange', type: '(value) => void', default: '—', description: 'Mudança.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'SelectableCard com value.' },
    { name: 'description', type: 'string', default: '—', description: 'Ajuda.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Arranjo.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa todos.' },
  ]),
}

export default doc
