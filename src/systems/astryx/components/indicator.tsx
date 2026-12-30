import { CheckIndicator, CheckboxIndicator, RadioIndicator, type IndicatorProps } from '@astryxdesign/core/Indicator'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const kinds = { checkbox: 'CheckboxIndicator', radio: 'RadioIndicator', check: 'CheckIndicator' } as const

function Mark({ values }: { values: Values }) {
  const size = values.size as 'sm' | 'md'
  const isDisabled = values.isDisabled as boolean
  if (values.kind === 'checkbox') return <CheckboxIndicator state={values.state as IndicatorProps<'multiSelection'>['state']} size={size} isDisabled={isDisabled} />
  const Single = values.kind === 'radio' ? RadioIndicator : CheckIndicator
  return <Single state={values.state === 'unchecked' ? 'unchecked' : 'checked'} size={size} isDisabled={isDisabled} />
}

const doc: ComponentDoc = {
  controls: [
    choice('kind', 'Desenho', 'checkbox', [['checkbox', 'Caixa'], ['radio', 'Rádio'], ['check', 'Visto']]),
    choice('state', 'Estado', 'checked', [['unchecked', 'Vazio'], ['checked', 'Marcado'], ['indeterminate', 'Parcial', 'Só a caixa tem este.']]),
    choice('size', 'Tamanho', 'md', [['sm', 'P'], ['md', 'M']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Mark values={values} />,
  Usage: () => (
    <Usage
      intro={<>Os indicadores são o <b>desenho da marca de seleção</b> usado por CheckboxInput, RadioList e menus. Sozinhos não são controles: não recebem foco nem clique.</>}
      sections={[
        {
          title: 'Controle de verdade',
          good: { caption: 'Numa linha que já é clicável e anuncia o estado.', node: <div className="row"><CheckboxIndicator state="checked" /> Plano anual (linha selecionável)</div> },
          bad: { caption: 'Sozinho como caixa de marcar, o teclado não alcança.', node: <div className="row"><CheckboxIndicator state="unchecked" /> Aceito os termos</div> },
        },
      ]}
      tips={['Um tema pode trocar o desenho com defineTheme({ indicators }).']}
    />
  ),
  code: (v) => {
    const name = kinds[v.kind as keyof typeof kinds]
    const state = v.kind !== 'checkbox' && v.state === 'indeterminate' ? 'checked' : v.state
    return example({
      imports: [name],
      extraImports: [],
      body: jsx(name, [line(`state="${state}"`, 'state'), str('size', v.size, 'md'), flag('isDisabled', v.isDisabled)]),
    })
  },
  props: propTable<IndicatorProps<'multiSelection'>>()([
    { name: 'state', type: "'unchecked' | 'checked' | 'indeterminate'", default: '—', description: 'O que desenhar; o parcial só existe na caixa.' },
    { name: 'size', type: "'sm' | 'md'", default: "'md'", description: '20 ou 24 px.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Aparência desativada.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo no lugar da marca.' },
  ]),
}

export default doc
