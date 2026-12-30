import { Button } from 'baseui/button'
import { Checkbox } from 'baseui/checkbox-v2'
import { FormControl } from 'baseui/form-control'
import { Input } from 'baseui/input'
import { Notification } from 'baseui/notification'
import { useRef, useState, type FormEvent } from 'react'
import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

function Demo() {
  const [email, setEmail] = useState('')
  const [receipt, setReceipt] = useState(true)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const input = useRef<HTMLInputElement>(null!)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const problem = !email ? 'Digite seu e-mail' : !/^\S+@\S+\.\S+$/.test(email) ? 'Confira o e-mail: ele tem o formato nome@exemplo.com' : ''
    setError(problem)
    setDone(!problem)
    if (problem) input.current?.focus()
  }

  return (
    <form noValidate onSubmit={submit} style={{ maxWidth: 340 }}>
      {done && <Notification kind="positive" overrides={{ Body: { style: { width: 'auto', marginBottom: '16px' } } }}>E-mail salvo.</Notification>}
      <FormControl label="E-mail" caption="Para enviar os recibos" error={error || undefined}>
        <Input inputRef={input} type="email" value={email} onChange={(e) => (setEmail(e.currentTarget.value), setDone(false))} />
      </FormControl>
      <Checkbox checked={receipt} onChange={(e) => setReceipt(e.currentTarget.checked)}>
        Receber recibos por e-mail
      </Checkbox>
      <div style={{ marginTop: 16 }}>
        <Button type="submit">Salvar</Button>
      </div>
    </form>
  )
}

const Page = () => (
  <>
    <p>
      O <code>FormControl</code> junta rótulo, ajuda e erro. Os campos cuidam do resto. O formulário bom é o que{' '}
      <b>pede pouco</b> e explica o erro.
    </p>

    <Section title="Experimente">
      <p>Envie vazio ou com um e-mail incompleto.</p>
      <Demo />
    </Section>

    <Section title="Como o FormControl funciona">
      <Points
        items={[
          'Aceita um único filho: o campo.',
          <>Se <code>error</code> ou <code>positive</code> for um texto, ele aparece no lugar da legenda.</>,
          'O estado de erro também passa para o campo de dentro.',
          'Em Checkbox e Radio, o rótulo do item é o texto ao lado; o do FormControl nomeia o grupo.',
        ]}
      />
      <Snippet
        code={`<FormControl label="E-mail" caption="Para enviar os recibos" error={error}>
  <Input value={email} onChange={(e) => setEmail(e.currentTarget.value)} />
</FormControl>`}
      />
    </Section>

    <Section title="Qual campo usar">
      <Table
        head={['Preciso de', 'Use']}
        rows={[
          ['Uma opção entre poucas', 'Radio group'],
          ['Uma opção entre muitas', 'Select'],
          ['Texto livre com sugestões', 'Combobox'],
          ['Ligar algo na hora', 'Switch'],
          ['Aceitar algo ao enviar', 'Checkbox'],
          ['Quantidade pequena', 'Stepper'],
          ['Código de confirmação', 'Pin code'],
        ]}
      />
    </Section>

    <Section title="Regras">
      <Points
        items={[
          'Valide ao enviar ou ao sair do campo, e não a cada letra.',
          'Com erro, leve o foco ao primeiro campo com problema.',
          'Marque o que é opcional, se quase tudo for obrigatório.',
          'Um botão primário só, com o verbo da ação.',
          <>Durante o envio, use <code>isLoading</code> no botão.</>,
        ]}
      />
    </Section>
  </>
)

const doc: PageDoc = { Page, source: 'https://baseweb.design/components/form-control/' }
export default doc
