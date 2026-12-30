import { Checkbox, type CheckboxProps } from '@react-spectrum/s2'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): CheckboxProps => ({
  size: v.size as Size,
  isEmphasized: v.isEmphasized as boolean,
  isIndeterminate: v.isIndeterminate as boolean,
  isInvalid: v.isInvalid as boolean,
  errorMessage: 'Marque para continuar.',
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Quero receber o resumo semanal', { prop: 'children' }),
    bool('isSelected', 'Marcado', true, { prop: 'defaultSelected' }),
    bool('isIndeterminate', 'Parcial', false, { hint: 'Quando representa vários itens e só parte está marcada.' }),
    bool('isEmphasized', 'Com ênfase', false, { hint: 'Azul quando marcado, para formulários e configurações.' }),
    sizes(),
    bool('isInvalid', 'Com erro'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <Checkbox key={String(values.isSelected)} {...toProps(values)} defaultSelected={values.isSelected as boolean}>
      {String(values.label)}
    </Checkbox>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Checkbox <b>seleciona</b>: marcar um item, aceitar um termo. Vale quando a pessoa confirma depois, num botão.
        </>
      }
      sections={[
        {
          title: 'Caixa, rádio ou chave',
          good: { caption: 'Cada caixa é independente: pode marcar uma, várias ou nenhuma.', node: <Checkbox>Lembrar neste aparelho</Checkbox> },
          bad: { caption: 'Ligar um recurso na hora é papel do Switch.', node: <Checkbox>Ligar o modo avião</Checkbox> },
        },
        {
          title: 'Texto',
          good: { caption: 'Diz o que acontece ao marcar.', node: <Checkbox>Enviar cópia para mim</Checkbox> },
          bad: { caption: 'Frase negativa: marcar para não receber confunde.', node: <Checkbox>Não desejo não receber cópia</Checkbox> },
        },
      ]}
      tips={['Várias caixas relacionadas vão num CheckboxGroup, com rótulo.', 'O estado parcial passa a marcado no primeiro clique.', 'Sem texto visível, dê um aria-label.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Checkbox'],
      body: jsx(
        'Checkbox',
        [
          !!v.isSelected && { key: 'isSelected', text: 'defaultSelected' },
          flag('isIndeterminate', v.isIndeterminate),
          flag('isEmphasized', v.isEmphasized),
          str('size', v.size, 'M'),
          flag('isInvalid', v.isInvalid),
          !!v.isInvalid && { key: 'isInvalid', text: 'errorMessage="Marque para continuar."' },
          flag('isDisabled', v.isDisabled),
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<CheckboxProps>()([
    { name: 'isSelected', type: 'boolean', default: '—', description: 'Estado, quando controlado.' },
    { name: 'defaultSelected', type: 'boolean', default: 'false', description: 'Estado inicial.' },
    { name: 'onChange', type: '(isSelected: boolean) => void', default: '—', description: 'Chamado quando muda.' },
    { name: 'isIndeterminate', type: 'boolean', default: 'false', description: 'Mostra o estado parcial.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Cor de destaque.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'isInvalid', type: 'boolean', default: 'false', description: 'Mostra erro.' },
    { name: 'errorMessage', type: 'ReactNode', default: '—', description: 'Mensagem do erro.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto de ajuda.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa.' },
  ]),
}

export default doc
