import { Button } from '@astryxdesign/core/Button'
import { FormLayout } from '@astryxdesign/core/FormLayout'
import { TextInput } from '@astryxdesign/core/TextInput'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type Direction = 'vertical' | 'horizontal' | 'horizontal-labels'

function Page() {
  const [direction, setDirection] = useState<Direction>('vertical')
  const [name, setName] = useState('')
  const [mail, setMail] = useState('ana@')
  const [sent, setSent] = useState(false)
  const invalid = sent && !/^\S+@\S+\.\S+$/.test(mail)

  return (
    <>
      <p>
        O FormLayout só posiciona os campos; o estado e o envio são da aplicação, num <code>&lt;form&gt;</code> comum. Os
        campos são controlados: recebem valor e avisam a mudança.
      </p>

      <Section title="Experimente">
        <Segmented label="direction" value={direction} options={['vertical', 'horizontal', 'horizontal-labels']} onChange={setDirection} />
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
          style={{ maxWidth: 640 }}
        >
          <FormLayout direction={direction}>
            <TextInput label="Nome" value={name} onChange={setName} isRequired />
            <TextInput label="E-mail" value={mail} onChange={setMail} status={invalid ? { type: 'error', message: 'Informe um e-mail como nome@exemplo.com.' } : undefined} />
          </FormLayout>
          <p>
            <Button type="submit" label="Enviar" variant="primary" />
          </p>
        </form>
      </Section>

      <Section title="Arranjo">
        <Table
          head={['Direção', 'Quando']}
          rows={[
            [<code>vertical</code>, 'A maioria: fácil de ler de cima a baixo'],
            [<code>horizontal</code>, 'Só campos que andam juntos (cidade e estado)'],
            [<code>horizontal-labels</code>, 'Telas de ajustes, rótulo ao lado; sempre o contêiner de fora'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Formulário curto numa coluna de até 640px, mesmo dentro de uma tela larga.',
            'Erro de validação junto do campo, nunca num toast.',
            'Uma ação principal; as outras com menos ênfase.',
            'O espaço entre campos é do FormLayout: não acrescente margens.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/components/FormLayout' }

export default page
