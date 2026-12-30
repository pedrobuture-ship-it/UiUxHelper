import { useState } from 'react'
import Container from '@cloudscape-design/components/container'
import RadioButton, { type RadioButtonProps } from '@cloudscape-design/components/radio-button'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [plan, setPlan] = useState('sob-demanda')
  const radio = (value: string, label: string, description: string) => (
    <Container>
      <RadioButton
        name="plano"
        value={value}
        checked={plan === value}
        onSelect={() => setPlan(value)}
        description={description}
        disabled={values.disabled as boolean}
        readOnly={values.readOnly as boolean}
      >
        {label}
      </RadioButton>
    </Container>
  )
  return (
    <div className="cs-field" role="radiogroup" aria-label="Cobrança">
      <SpaceBetween size="s">
        {radio('sob-demanda', String(values.label), String(values.description))}
        {radio('reserva', 'Capacidade reservada', 'Preço menor, com compromisso de um ano.')}
      </SpaceBetween>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Sob demanda', { prop: 'children' }),
    txt('description', 'Descrição', 'Paga só pelo que usar.'),
    bool('disabled', 'Desativado'),
    bool('readOnly', 'Somente leitura'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O botão avulso é para quando as opções ficam <b>separadas na tela</b> mas fazem parte da mesma escolha. Se puderem
          ficar juntas, use Radio group.
        </>
      }
      sections={[
        {
          title: 'Uma marcada por vez',
          good: { caption: 'Mesmo name, um só checked.', node: <SpaceBetween size="xs"><RadioButton name="a" checked onSelect={() => {}}>Diário</RadioButton><RadioButton name="a" checked={false} onSelect={() => {}}>Semanal</RadioButton></SpaceBetween> },
          bad: { caption: 'Duas marcadas não fazem sentido numa escolha única.', node: <SpaceBetween size="xs"><RadioButton name="b" checked onSelect={() => {}}>Diário</RadioButton><RadioButton name="c" checked onSelect={() => {}}>Semanal</RadioButton></SpaceBetween> },
        },
      ]}
      tips={['Não ponha links no rótulo nem na descrição.', 'Envolva o conjunto com um role="radiogroup" nomeado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['RadioButton', 'SpaceBetween'],
      extraImports: [useStateImport],
      setup: [line("const [plan, setPlan] = useState('sob-demanda')"), line('')],
      body: [
        '<div role="radiogroup" aria-label="Cobrança">',
        '  <SpaceBetween size="s">',
        '    <RadioButton',
        '      name="plano"',
        "      checked={plan === 'sob-demanda'}",
        "      onSelect={() => setPlan('sob-demanda')}",
        on('description', v.description, `      description={${JSON.stringify(v.description)}}`),
        on('disabled', v.disabled, '      disabled'),
        on('readOnly', v.readOnly, '      readOnly'),
        '    >',
        line(`      {${JSON.stringify(v.label)}}`, 'label'),
        '    </RadioButton>',
        "    <RadioButton name=\"plano\" checked={plan === 'reserva'} onSelect={() => setPlan('reserva')}>",
        '      Capacidade reservada',
        '    </RadioButton>',
        '  </SpaceBetween>',
        '</div>',
      ],
    }),
  props: propTable<RadioButtonProps>()([
    { name: 'checked', type: 'boolean', default: '—', description: 'Marcado.' },
    { name: 'name', type: 'string', default: '—', description: 'Liga os botões da mesma escolha.' },
    { name: 'value', type: 'string', default: '—', description: 'Valor no formulário.' },
    { name: 'onSelect', type: '() => void', default: '—', description: 'Chamado ao marcar.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Rótulo.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Explicação abaixo.' },
    { name: 'disabled', type: 'boolean', default: '—', description: 'Desativa.' },
    { name: 'readOnly', type: 'boolean', default: '—', description: 'Somente leitura.' },
  ]),
}

export default doc
