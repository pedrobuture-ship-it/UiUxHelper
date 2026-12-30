import { Switch, type SwitchProps } from '@react-spectrum/s2'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): SwitchProps => ({
  size: v.size as Size,
  isEmphasized: v.isEmphasized as boolean,
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Modo silencioso', { prop: 'children' }),
    bool('isSelected', 'Ligado', true, { prop: 'defaultSelected' }),
    bool('isEmphasized', 'Com ênfase'),
    sizes(),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <Switch key={String(values.isSelected)} {...toProps(values)} defaultSelected={values.isSelected as boolean}>
      {String(values.label)}
    </Switch>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Switch <b>liga e desliga na hora</b> uma preferência ou um recurso, sem botão de salvar.
        </>
      }
      sections={[
        {
          title: 'Texto',
          good: { caption: 'O nome da preferência, em uma a três palavras.', node: <Switch defaultSelected>Legendas automáticas</Switch> },
          bad: { caption: '"Ligar" repete o que a chave já mostra.', node: <Switch defaultSelected>Ligar as legendas</Switch> },
        },
      ]}
      tips={[
        'A chave só tem ligado e desligado: para um estado parcial, use Checkbox.',
        'Escolha um jeito de nomear (substantivos ou verbos) e mantenha em todas as chaves da tela.',
        'Sem texto, só quando o contexto deixa claro, como no título de um painel; ainda assim dê um aria-label.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Switch'],
      body: jsx(
        'Switch',
        [!!v.isSelected && { key: 'isSelected', text: 'defaultSelected' }, flag('isEmphasized', v.isEmphasized), str('size', v.size, 'M'), flag('isDisabled', v.isDisabled)],
        [text('label', v.label)],
      ),
    }),
  props: propTable<SwitchProps>()([
    { name: 'isSelected', type: 'boolean', default: '—', description: 'Estado, quando controlado.' },
    { name: 'defaultSelected', type: 'boolean', default: 'false', description: 'Estado inicial.' },
    { name: 'onChange', type: '(isSelected: boolean) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Cor de destaque.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto de ajuda.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
