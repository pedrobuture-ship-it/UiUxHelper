import { BrSwitch, type BrSwitchProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): BrSwitchProps => ({
  label: String(v.label),
  alignLabel: v.alignLabel as BrSwitchProps['alignLabel'],
  size: v.size as BrSwitchProps['size'],
  checkedLabel: v.states ? 'Ligado' : undefined,
  uncheckedLabel: v.states ? 'Desligado' : undefined,
  hasIcon: v.hasIcon as boolean,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Alto contraste'),
    choice('alignLabel', 'Posição do rótulo', 'left', [
      ['left', 'Antes'],
      ['right', 'Depois'],
      ['top', 'Acima'],
    ]),
    choice('size', 'Tamanho', 'medium', [
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
    bool('states', 'Texto do estado', false, { prop: 'checkedLabel' }),
    bool('hasIcon', 'Ícone no botão'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <BrSwitch defaultChecked {...toProps(values)} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Interruptor liga ou desliga algo que <b>vale na hora</b>, sem botão de salvar.
        </>
      }
      sections={[
        {
          title: 'Efeito imediato',
          good: { caption: 'Preferência aplicada assim que muda.', node: <BrSwitch label="Alto contraste" /> },
          bad: { caption: 'Aceitar termos só vale ao enviar: use Checkbox.', node: <BrSwitch label="Li e aceito os termos" /> },
        },
      ]}
      tips={['O rótulo nomeia o que liga; não escreva "ligar/desligar".', 'Não dependa só da cor: o texto do estado ajuda.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrSwitch'],
      body: jsx('BrSwitch', [
        str('label', v.label),
        str('alignLabel', v.alignLabel, 'left'),
        str('size', v.size, 'medium'),
        !!v.states && { key: 'states', text: 'checkedLabel="Ligado"' },
        !!v.states && { key: 'states', text: 'uncheckedLabel="Desligado"' },
        flag('hasIcon', v.hasIcon),
        flag('disabled', v.disabled),
      ]),
    }),
  props: propTable<BrSwitchProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Nome do que é ligado.' },
    { name: 'alignLabel', type: "'left' | 'right' | 'top'", default: "'left'", description: 'Posição do rótulo.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'checkedLabel', type: 'string', default: '—', description: 'Texto quando ligado.' },
    { name: 'uncheckedLabel', type: 'string', default: '—', description: 'Texto quando desligado.' },
    { name: 'hasIcon', type: 'boolean', default: 'false', description: 'Ícone dentro do botão.' },
    { name: 'onChange', type: '(checked: boolean) => void', default: '—', description: 'Chamado ao mudar.' },
  ]),
}

export default doc
