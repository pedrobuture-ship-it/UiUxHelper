import { BrRadio, type BrRadioProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Atendimento presencial'),
    choice('state', 'Estado', '', [
      ['', 'Normal'],
      ['valid', 'Válido'],
      ['invalid', 'Inválido'],
    ]),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <BrRadio
      id="gv-radio"
      name="gv-radio-demo"
      label={String(values.label)}
      state={(values.state || undefined) as BrRadioProps['state']}
      disabled={values.disabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Botão de opção: <b>uma única escolha</b> entre alternativas que se excluem. Quase sempre em grupo.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: {
            caption: 'Duas ou mais opções do mesmo nome.',
            node: (
              <div className="stack">
                <BrRadio id="gv-r1" name="gv-turn" label="Manhã" />
                <BrRadio id="gv-r2" name="gv-turn" label="Tarde" />
              </div>
            ),
          },
          bad: { caption: 'Sozinho não dá para desmarcar: use Checkbox.', node: <BrRadio id="gv-r3" name="gv-alone" label="Aceito receber avisos" /> },
        },
      ]}
      tips={['Todas as opções de um grupo têm o mesmo name.', 'Com muitas opções, use uma lista de seleção.']}
    />
  ),
  code: (v) => example({ imports: ['BrRadio'], body: jsx('BrRadio', [{ text: 'name="atendimento"' }, str('label', v.label), str('state', v.state, ''), flag('disabled', v.disabled)]) }),
  props: propTable<BrRadioProps>()([
    { name: 'name', type: 'string', default: '—', description: 'Agrupa as opções.' },
    { name: 'label', type: 'ReactNode', default: '—', description: 'Texto da opção.' },
    { name: 'state', type: "'valid' | 'invalid'", default: '—', description: 'Estado de validação.' },
    { name: 'checked', type: 'boolean', default: '—', description: 'Marcação controlada.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Fica ao lado do próximo.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
