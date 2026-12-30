import { Button, ButtonGroup, Checkbox, Form, type FormProps, Picker, PickerItem, TextField } from '@react-spectrum/s2'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size, useStateImport } from '../kit'

const toProps = (v: Values): Omit<FormProps, 'children'> => ({
  size: v.size as Size,
  labelPosition: v.labelPosition as 'top' | 'side',
  labelAlign: v.labelAlign as 'start' | 'end',
  necessityIndicator: v.necessityIndicator as 'icon' | 'label',
  isEmphasized: v.isEmphasized as boolean,
  isDisabled: v.isDisabled as boolean,
})

function Demo({ v }: { v: Values }) {
  const [sent, setSent] = useState('')
  return (
    <Form
      {...toProps(v)}
      UNSAFE_style={{ width: '100%' }}
      onSubmit={(e) => {
        e.preventDefault()
        setSent(String(new FormData(e.currentTarget).get('email')))
      }}
      onReset={() => setSent('')}
    >
      <TextField label="Nome" name="nome" />
      <TextField label="E-mail" name="email" type="email" isRequired />
      <Picker label="Assunto" name="assunto" defaultValue="duvida">
        <PickerItem id="duvida">Dúvida</PickerItem>
        <PickerItem id="sugestao">Sugestão</PickerItem>
      </Picker>
      <Checkbox name="copia">Receber uma cópia</Checkbox>
      <ButtonGroup>
        <Button type="submit" variant="accent">
          Enviar
        </Button>
        <Button type="reset" variant="secondary">
          Limpar
        </Button>
      </ButtonGroup>
      {sent && <span role="status">Enviado para {sent}.</span>}
    </Form>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('labelPosition', 'Posição do rótulo', 'top', [['top', 'Acima'], ['side', 'Ao lado']]),
    choice('labelAlign', 'Alinhamento do rótulo', 'start', [['start', 'Início'], ['end', 'Fim']]),
    choice('necessityIndicator', 'Obrigatórios', 'icon', [['icon', 'Asterisco'], ['label', 'Texto']]),
    sizes(),
    bool('isEmphasized', 'Com ênfase'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Demo v={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Form <b>alinha os campos</b> e repassa a eles tamanho, posição do rótulo e estado, além de integrar com a validação e o envio do HTML.
        </>
      }
      sections={[
        {
          title: 'Marcar a minoria',
          good: {
            caption: 'Quase tudo obrigatório: marca só o opcional.',
            node: (
              <Form>
                <TextField label="Nome" />
                <TextField label="E-mail" />
                <TextField label="Apelido (opcional)" />
              </Form>
            ),
          },
          bad: {
            caption: 'Asterisco em quase todos vira ruído.',
            node: (
              <Form>
                <TextField label="Nome" isRequired />
                <TextField label="E-mail" isRequired />
                <TextField label="Telefone" isRequired />
              </Form>
            ),
          },
        },
      ]}
      tips={[
        'O botão de envio tem type="submit"; o de limpar, type="reset".',
        'O Enter envia o formulário.',
        'Mensagens de erro vindas do servidor podem ser passadas em validationErrors, pelo nome do campo.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'ButtonGroup', 'Checkbox', 'Form', 'Picker', 'PickerItem', 'TextField'],
      extraImports: [useStateImport],
      setup: [line("const [sent, setSent] = useState('')")],
      body: jsx(
        'Form',
        [
          str('labelPosition', v.labelPosition, 'top'),
          str('labelAlign', v.labelAlign, 'start'),
          str('necessityIndicator', v.necessityIndicator, 'icon'),
          str('size', v.size, 'M'),
          flag('isEmphasized', v.isEmphasized),
          flag('isDisabled', v.isDisabled),
          line('onSubmit={(e) => {'),
          line('  e.preventDefault()'),
          line("  setSent(String(new FormData(e.currentTarget).get('email')))"),
          line('}}'),
        ],
        [
          line('<TextField label="Nome" name="nome" />'),
          line('<TextField label="E-mail" name="email" type="email" isRequired />'),
          ...jsx('Picker', [line('label="Assunto"'), line('name="assunto"'), line('defaultValue="duvida"')], [line('<PickerItem id="duvida">Dúvida</PickerItem>'), line('<PickerItem id="sugestao">Sugestão</PickerItem>')]),
          line('<Checkbox name="copia">Receber uma cópia</Checkbox>'),
          ...jsx('ButtonGroup', [], [line('<Button type="submit" variant="accent">Enviar</Button>'), line('<Button type="reset" variant="secondary">Limpar</Button>')]),
          line('{sent && <span role="status">Enviado para {sent}.</span>}'),
        ],
      ),
    }),
  props: propTable<FormProps>()([
    { name: 'onSubmit', type: '(e: FormEvent) => void', default: '—', description: 'Envio do formulário.' },
    { name: 'onReset', type: '(e: FormEvent) => void', default: '—', description: 'Limpeza.' },
    { name: 'action', type: 'string | (formData) => void', default: '—', description: 'Destino ou função de envio.' },
    { name: 'validationBehavior', type: "'native' | 'aria'", default: "'native'", description: 'Bloqueia o envio ou só marca os campos.' },
    { name: 'validationErrors', type: 'Record<string, string | string[]>', default: '—', description: 'Erros vindos do servidor, por nome.' },
    { name: 'labelPosition', type: "'top' | 'side'", default: "'top'", description: 'Rótulos acima ou ao lado.' },
    { name: 'labelAlign', type: "'start' | 'end'", default: "'start'", description: 'Alinhamento dos rótulos.' },
    { name: 'necessityIndicator', type: "'icon' | 'label'", default: "'icon'", description: 'Como marcar obrigatórios.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho dos campos.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Campos com destaque.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa tudo.' },
  ]),
}

export default doc
