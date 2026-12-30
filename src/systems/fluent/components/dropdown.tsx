import { Dropdown, Field, Option, type DropdownProps } from '@fluentui/react-components'
import { bool, choice, PMG, txt, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const services = ['Formatação', 'Limpeza', 'Redes', 'Recuperação de dados']

const toProps = (v: Values): DropdownProps => ({
  appearance: v.appearance as DropdownProps['appearance'],
  size: v.size as DropdownProps['size'],
  placeholder: String(v.placeholder) || undefined,
  multiselect: v.multiselect as boolean,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'outline', {
      outline: 'O padrão.',
      underline: 'Só a linha de baixo.',
      'filled-darker': 'Fundo mais escuro.',
      'filled-lighter': 'Fundo mais claro.',
    }),
    txt('placeholder', 'Placeholder', 'Escolha um serviço', { hint: 'É uma dica, não substitui o rótulo.' }),
    bool('multiselect', 'Várias opções'),
    choice('size', 'Tamanho', 'medium', PMG),
    bool('disabled', 'Desativado'),
  ],

  Preview: ({ values }) => (
    <Field className="wide" label="Serviço">
      <Dropdown key={String(values.multiselect)} {...toProps(values)}>
        {services.map((s) => (
          <Option key={s}>{s}</Option>
        ))}
      </Dropdown>
    </Field>
  ),
  Sample: ({ option }) => <Dropdown appearance={option as DropdownProps['appearance']} size="small" aria-label={option} style={{ minWidth: 80, width: 90 }} />,

  Usage: () => (
    <Usage
      intro={
        <>
          Para escolher <b>uma ou várias opções</b> com estilo próprio, como em filtros e ordenação. Em formulário no
          celular, prefira <b>Select</b>; para digitar, <b>Combobox</b>.
        </>
      }
      sections={[
        {
          title: 'Opções',
          good: {
            caption: 'Curtas e paralelas.',
            node: <Dropdown aria-label="Ordenar" placeholder="Ordenar por"><Option>Nome</Option><Option>Data</Option></Dropdown>,
          },
          bad: {
            caption: 'Repetem o começo e atrapalham a leitura.',
            node: <Dropdown aria-label="Ordenar" placeholder="Escolha"><Option>Ordenar por nome</Option><Option>Ordenar por data</Option></Dropdown>,
          },
        },
      ]}
      tips={['Opções com conteúdo complexo precisam da prop text.', 'Em multisseleção, o campo mostra a contagem quando não cabe.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Dropdown', 'Field', 'Option'],
      body: jsx(
        'Field',
        [{ text: 'label="Serviço"' }],
        jsx(
          'Dropdown',
          [
            str('appearance', v.appearance, 'outline'),
            str('placeholder', v.placeholder, ''),
            flag('multiselect', v.multiselect),
            str('size', v.size, 'medium'),
            flag('disabled', v.disabled),
          ],
          services.map((s) => line(`<Option>${s}</Option>`)),
        ),
      ),
    }),

  props: propTable<DropdownProps>()([
    { name: 'multiselect', type: 'boolean', default: 'false', description: 'Permite várias escolhas.' },
    { name: 'appearance', type: "'outline' | 'underline' | 'filled-darker' | 'filled-lighter'", default: "'outline'", description: 'Estilo visual.' },
    { name: 'placeholder', type: 'string', default: '—', description: 'Texto quando vazio.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'selectedOptions', type: 'string[]', default: '—', description: 'Escolhas, quando controlado.' },
    { name: 'defaultSelectedOptions', type: 'string[]', default: '—', description: 'Escolhas iniciais.' },
    { name: 'onOptionSelect', type: '(ev, data) => void', default: '—', description: 'Chamado ao escolher.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
