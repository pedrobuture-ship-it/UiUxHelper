import { BrButton, BrInput } from '@govbr-ds/react-components'
import { useState } from 'react'
import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Demo() {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const missing = sent && !name.trim()
  return (
    <form
      noValidate
      style={{ maxWidth: 320 }}
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <p>
        <strong>Agendar atendimento</strong>
        <br />
        <small>Os campos com * são obrigatórios.</small>
      </p>
      <BrInput label="Nome completo *" value={name} onChange={(e) => setName(e.target.value)} status={missing ? 'danger' : undefined} feedbackText={missing ? 'Digite o seu nome.' : undefined} />
      <BrInput label="Melhor horário" placeholder="Exemplo: de manhã" />
      <div className="row">
        <BrButton primary type="submit">
          Agendar
        </BrButton>
        <BrButton type="button" onClick={() => (setName(''), setSent(false))}>
          Limpar
        </BrButton>
      </div>
      {sent && !missing && <p role="status">Pronto (é só uma demonstração: nada foi enviado).</p>}
    </form>
  )
}

function Page() {
  return (
    <>
      <p>Um formulário é um grupo de campos com um objetivo. O título diz qual é e é o maior texto dele.</p>

      <Section title="Exemplo">
        <p>Envie em branco para ver o erro.</p>
        <Demo />
      </Section>

      <Section title="Partes">
        <Cards
          items={[
            { title: 'Título e subtítulo', text: 'O que se consegue ao preencher.' },
            { title: 'Rótulos', text: 'Curtos e diretos, dizendo o que se espera.' },
            { title: 'Ajuda', text: 'Exemplo no campo, máscara, texto auxiliar ou mensagem.' },
            { title: 'Botões', text: 'Um principal; os outros com menos destaque.' },
          ]}
        />
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Siga a ordem que a pessoa espera: primeiro o nome, depois o sobrenome.',
            'Leve o foco ao primeiro campo obrigatório.',
            'Divida formulários longos em etapas (veja Step e Wizard).',
            'Só peça o que o serviço realmente usa.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/padroes/design/formulario' }

export default page
