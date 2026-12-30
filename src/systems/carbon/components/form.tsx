import { Button, Form, FormGroup, InlineNotification, RadioButton, RadioButtonGroup, Stack, TextInput } from '@carbon/react'
import { useState, type ComponentProps, type FormEvent } from 'react'
import { jsx, line, propTable } from '../../code'
import { range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [name, setName] = useState('')
  const [state, setState] = useState<'idle' | 'error' | 'ok'>('idle')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setState(name.trim() ? 'ok' : 'error')
  }
  return (
    <Form onSubmit={submit} aria-label="Novo projeto" style={{ width: 320, maxWidth: '100%' }}>
      <Stack gap={Number(values.gap)}>
        <TextInput id="f-name" labelText="Nome do projeto" value={name} onChange={(e) => setName(e.target.value)} invalid={state === 'error'} invalidText="Dê um nome ao projeto" />
        <FormGroup legendText={String(values.legendText)}>
          <RadioButtonGroup name="vis" defaultSelected="priv">
            <RadioButton value="priv" id="f-priv" labelText="Privado" />
            <RadioButton value="pub" id="f-pub" labelText="Público" />
          </RadioButtonGroup>
        </FormGroup>
        {state === 'ok' && <InlineNotification kind="success" title="Criado" subtitle="(só de exemplo)" lowContrast hideCloseButton />}
        <Button type="submit">Criar projeto</Button>
      </Stack>
    </Form>
  )
}

const doc: ComponentDoc = {
  controls: [range('gap', 'Espaço entre campos', 6, [2, 9, 1], { hint: 'É o índice da escala de espaçamento do Carbon.' }), txt('legendText', 'Título do grupo', 'Visibilidade')],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => <Usage intro="Form organiza os campos; Stack dá o ritmo vertical e FormGroup junta os que tratam do mesmo assunto. Tente enviar vazio." tips={['Uma coluna é lida mais rápido que duas.', 'Valide ao enviar ou ao sair do campo, não a cada tecla.', 'Marque o que é opcional, se quase tudo for obrigatório.']} />,
  code: (v) => example({ imports: ['Button', 'Form', 'FormGroup', 'Stack', 'TextInput'], body: jsx('Form', [{ text: 'aria-label="Novo projeto"' }], [line('<Stack gap={' + Number(v.gap) + '}>', 'gap'), line('  <TextInput id="nome" labelText="Nome do projeto" />'), line(`  <FormGroup legendText="${String(v.legendText).replace(/["<>{}]/g, '')}">…</FormGroup>`, 'legendText'), line('  <Button type="submit">Criar projeto</Button>'), line('</Stack>')]) }),
  props: propTable<ComponentProps<typeof FormGroup>>()([
    { name: 'legendText', type: 'ReactNode', default: 'obrigatório', description: 'Título do grupo (fieldset).' },
    { name: 'message', type: 'boolean', default: 'false', description: 'Mostra messageText.' },
    { name: 'messageText', type: 'string', default: "''", description: 'Mensagem do grupo.' },
    { name: 'invalid', type: 'boolean', default: 'false', description: 'Grupo com erro.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa o grupo.' },
  ]),
}
export default doc
