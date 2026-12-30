import { FormControl, TextInput } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const messages = { error: 'Esse nome já está em uso.', success: 'Nome disponível.' }

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Nome do repositório', { prop: false }),
    bool('caption', 'Legenda', true, { prop: false }),
    choice('validation', 'Validação', 'nenhuma', [['nenhuma', 'Nenhuma'], ['success', 'Sucesso'], ['error', 'Erro']], { prop: 'variant' }),
    bool('required', 'Obrigatório'),
    bool('hidden', 'Rótulo só para leitores de tela', false, { prop: 'visuallyHidden' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => {
    const validation = values.validation as 'nenhuma' | 'success' | 'error'
    return (
      <div style={{ width: 'min(300px, 100%)' }}>
        <FormControl required={values.required as boolean} disabled={values.disabled as boolean}>
          <FormControl.Label visuallyHidden={values.hidden as boolean}>{String(values.label)}</FormControl.Label>
          <TextInput block />
          {values.caption ? <FormControl.Caption>Curto e fácil de lembrar.</FormControl.Caption> : null}
          {validation !== 'nenhuma' && <FormControl.Validation variant={validation}>{messages[validation]}</FormControl.Validation>}
        </FormControl>
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro="Monta um campo completo: rótulo, controle, legenda e mensagem de validação, ligados para leitores de tela."
      sections={[
        {
          title: 'Legenda',
          good: { caption: 'Acrescenta algo.', node: <FormControl><FormControl.Label>Usuário</FormControl.Label><TextInput /><FormControl.Caption>Aparece no seu endereço público.</FormControl.Caption></FormControl> },
          bad: { caption: 'Repete o rótulo.', node: <FormControl><FormControl.Label>Usuário</FormControl.Label><TextInput /><FormControl.Caption>Digite o usuário.</FormControl.Caption></FormControl> },
        },
      ]}
      tips={['Uma mensagem de validação por campo, dizendo como corrigir.', 'Uma caixa ou rádio sozinho não leva erro próprio: valide o grupo.']}
    />
  ),
  code: (v) => {
    const validation = String(v.validation)
    return example({
      imports: ['FormControl', 'TextInput'],
      body: jsx('FormControl', [flag('required', v.required), flag('disabled', v.disabled)], [
        line(`<FormControl.Label${v.hidden ? ' visuallyHidden' : ''}>${text('label', v.label).text}</FormControl.Label>`, v.hidden ? 'hidden' : 'label'),
        line('<TextInput />'),
        ...(v.caption ? [line('<FormControl.Caption>Curto e fácil de lembrar.</FormControl.Caption>', 'caption')] : []),
        ...(validation !== 'nenhuma' ? jsx('FormControl.Validation', [str('validation', validation, undefined, 'variant')], [line(messages[validation as 'error'])]) : []),
      ]),
    })
  },
  props: propTable<ComponentProps<typeof FormControl>>()([
    { name: 'required', type: 'boolean', default: 'false', description: 'Marca e exige o campo.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o conjunto.' },
    { name: 'layout', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Posição do rótulo.' },
    { name: 'id', type: 'string', default: 'automático', description: 'Id do controle.' },
  ]),
}
export default doc
