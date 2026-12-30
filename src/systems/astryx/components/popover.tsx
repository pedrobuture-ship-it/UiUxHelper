import { Button } from '@astryxdesign/core/Button'
import { CheckboxInput } from '@astryxdesign/core/CheckboxInput'
import { Popover, type PopoverProps } from '@astryxdesign/core/Popover'
import { useState } from 'react'
import { jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [paid, setPaid] = useState(true)
  return (
    <Popover
      placement={values.placement as PopoverProps['placement']}
      alignment={values.alignment as PopoverProps['alignment']}
      padding={Number(values.padding) as 3}
      width={Number(values.width) || undefined}
      presentation={values.presentation as PopoverProps['presentation']}
      hasLightDismiss={values.hasLightDismiss as boolean}
      label="Filtros"
      closeButtonLabel="Fechar filtros"
      content={<CheckboxInput label="Só pedidos pagos" value={paid} onChange={setPaid} />}
    >
      <Button label="Filtros" />
    </Popover>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('placement', 'Lado', 'below', [['above', 'Acima'], ['below', 'Abaixo'], ['start', 'Antes'], ['end', 'Depois']]),
    choice('alignment', 'Alinhamento', 'start', [['start', 'Começo'], ['center', 'Centro'], ['end', 'Fim']]),
    choice('presentation', 'Forma', 'popover', [['popover', 'Flutuante'], ['bottom-sheet', 'Folha'], ['adaptive', 'Conforme a tela']]),
    choice('padding', 'Espaço', '3', [['0', '0'], ['2', '2'], ['3', '3'], ['5', '5']]),
    range('width', 'Largura', 0, [0, 360, 40], { hint: '0 = automática.' }),
    bool('hasLightDismiss', 'Clique fora fecha', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Popover é uma <b>camada presa a um botão</b>, aberta por clique, para uma tarefa secundária.</>}
      sections={[
        {
          title: 'Tarefa pequena',
          good: { caption: 'Filtros rápidos junto do botão.', node: <div>[Filtros ▾] ☑ Só pagos</div> },
          bad: { caption: 'Camada dentro de camada confunde o foco.', node: <div>popover › popover › popover</div> },
        },
      ]}
      tips={['Sempre há como fechar: clique fora, Esc ou um botão.', 'O gatilho precisa ser um botão.', 'Texto curto ao apontar é Tooltip.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Popover'],
      body: jsx(
        'Popover',
        [
          str('placement', v.placement, 'below'),
          str('alignment', v.alignment, 'start'),
          str('presentation', v.presentation, 'popover'),
          num('padding', v.padding, 3),
          num('width', v.width, 0),
          !v.hasLightDismiss && line('hasLightDismiss={false}', 'hasLightDismiss'),
          line('label="Filtros"'),
          line('closeButtonLabel="Fechar filtros"'),
          line('content={<p>Conteúdo</p>}'),
        ],
        [line('<Button label="Filtros" />')],
      ),
    }),
  props: propTable<PopoverProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'O botão que abre.' },
    { name: 'content', type: 'ReactNode', default: '—', description: 'A camada.' },
    { name: 'placement', type: "'above' | 'below' | 'start' | 'end'", default: "'below'", description: 'Lado.' },
    { name: 'alignment', type: "'start' | 'center' | 'end'", default: "'start'", description: 'Alinhamento.' },
    { name: 'presentation', type: "'popover' | 'bottom-sheet' | 'adaptive'", default: "'popover'", description: 'Superfície.' },
    { name: 'padding', type: '0 | 0.5 | … | 10', default: '3', description: 'Espaço interno.' },
    { name: 'width', type: 'number | string', default: "'auto'", description: 'Largura.' },
    { name: 'hasLightDismiss', type: 'boolean', default: 'true', description: 'Fecha ao clicar fora.' },
    { name: 'hasAutoFocus', type: 'boolean', default: 'true', description: 'Foco entra ao abrir.' },
    { name: 'label', type: 'string', default: '—', description: 'Nome do diálogo.' },
    { name: 'closeButtonLabel', type: 'string', default: "'Close popover'", description: 'Botão de fechar oculto.' },
    { name: 'isOpen', type: 'boolean', default: '—', description: 'Controlado.' },
  ]),
}

export default doc
