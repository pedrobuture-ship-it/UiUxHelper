import { Button, ButtonSet, Form, PasswordInput, Stack, TextInput } from '@carbon/react'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const fields = [
  { id: 'nome', label: 'Nome', required: true },
  { id: 'email', label: 'E-mail', required: true },
  { id: 'fone', label: 'Telefone', required: false },
]

function Page() {
  const [mostly, setMostly] = useState<'obrigatorios' | 'opcionais'>('obrigatorios')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState(false)

  const label = (l: string, required: boolean) => (mostly === 'obrigatorios' ? (required ? l : `${l} (opcional)`) : required ? `${l} (obrigatório)` : l)

  return (
    <>
      <p>Um formulário pede dados ou configura algo. Peça só o necessário, na ordem que a pessoa espera, sem obrigar a alternar entre teclado e mouse.</p>

      <Section title="Obrigatório ou opcional">
        <p>Marque só a minoria, e do mesmo jeito no produto todo.</p>
        <Segmented label="A maioria dos campos é" value={mostly} options={[['obrigatorios', 'Obrigatória'], ['opcionais', 'Opcional']]} onChange={setMostly} />
        <div className="demo stack" style={{ gap: 12, maxWidth: 280 }}>
          {fields.map((f, i) => (
            <TextInput key={f.id} id={`p-${f.id}`} labelText={label(f.label, mostly === 'obrigatorios' ? f.required : i === 0)} />
          ))}
        </div>
      </Section>

      <Section title="Validação">
        <p>Valide quando o campo perde o foco, e diga o que corrigir. Saia do campo abaixo com poucos caracteres.</p>
        <Form className="demo" style={{ maxWidth: 320 }} onSubmit={(e) => { e.preventDefault(); setTouched(true) }}>
          <Stack gap={5}>
            <TextInput id="p-user" labelText="Usuário" value={name} onChange={(e) => setName(e.target.value)} />
            <PasswordInput id="p-pass" labelText="Senha" helperText="Pelo menos 8 caracteres." value={password} onChange={(e) => setPassword(e.target.value)} onBlur={() => setTouched(true)} invalid={touched && password.length < 8} invalidText={`A senha precisa de 8 caracteres; tem ${password.length}.`} showPasswordLabel="Mostrar senha" hidePasswordLabel="Esconder senha" />
            <ButtonSet stacked>
              <Button kind="secondary" type="button" onClick={() => { setName(''); setPassword(''); setTouched(false) }}>Cancelar</Button>
              <Button type="submit">Criar</Button>
            </ButtonSet>
          </Stack>
        </Form>
      </Section>

      <Section title="Que controle usar">
        <Table
          head={['Preciso de', 'Controle']}
          rows={[
            ['Poucas palavras', 'TextInput'],
            ['Várias linhas', 'TextArea'],
            ['Várias escolhas', 'Checkbox'],
            ['Uma entre poucas', 'RadioButton'],
            ['Mais de cinco opções', 'Dropdown, ComboBox ou MultiSelect'],
            ['Ligar e desligar na hora', 'Toggle'],
            ['Número, data ou hora', 'NumberInput, Slider, DatePicker, TimePicker'],
          ]}
        />
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Rótulo sempre visível, acima do campo, com uma a três palavras e sem dois-pontos.',
            'Informação essencial vai no texto de ajuda, não no placeholder nem numa dica.',
            'Preencha o que já se sabe e sugira padrões seguros.',
            'A largura do campo sugere o tamanho da resposta.',
            'Formulário longo: revele campos conforme as respostas ou divida em seções.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/core/patterns/forms' }
export default page
