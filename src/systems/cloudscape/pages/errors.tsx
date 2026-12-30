import Alert from '@cloudscape-design/components/alert'
import Button from '@cloudscape-design/components/button'
import ExpandableSection from '@cloudscape-design/components/expandable-section'
import Form from '@cloudscape-design/components/form'
import FormField from '@cloudscape-design/components/form-field'
import Input from '@cloudscape-design/components/input'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [name, setName] = useState('')
  const [touched, setTouched] = useState(false)
  const [server, setServer] = useState(false)

  const error = !name.trim()
    ? 'Nome da fila é obrigatório.'
    : /[^a-z0-9-]/i.test(name)
      ? 'O nome tem caracteres que não valem. Use letras, números e hífen.'
      : ''

  return (
    <>
      <p>
        Diga <b>onde</b> o problema aconteceu, <b>o que</b> houve e <b>o que fazer</b>. A mensagem fica o mais perto
        possível da origem.
      </p>

      <Section title="Experimente">
        <p>Saia do campo vazio ou use espaço no nome. O nome “pedidos” já existe e só o “servidor” descobre.</p>
        <div className="demo">
          <form
            className="cs-wide"
            noValidate
            onSubmit={(e) => {
              e.preventDefault()
              setTouched(true)
              setServer(!error && name.trim().toLowerCase() === 'pedidos')
            }}
          >
            <Form
              actions={
                <Button variant="primary" formAction="submit">
                  Criar fila
                </Button>
              }
              errorText={server ? 'Já existe uma fila com esse nome. Escolha outro.' : undefined}
              errorIconAriaLabel="Erro"
            >
              <FormField label="Nome da fila" errorText={touched && error ? error : undefined} i18nStrings={{ errorIconAriaLabel: 'Erro' }}>
                <Input
                  value={name}
                  onChange={({ detail }) => {
                    setName(detail.value)
                    setServer(false)
                  }}
                  onBlur={() => setTouched(true)}
                />
              </FormField>
            </Form>
          </form>
        </div>
      </Section>

      <Section title="Onde mostrar">
        <Table
          head={['Situação', 'Onde']}
          rows={[
            ['Campo errado, visto no navegador', 'no próprio campo'],
            ['Erro que volta do servidor no envio', 'alerta acima dos botões do formulário'],
            ['Falha ao excluir um recurso', 'Flashbar no topo da página'],
            ['Componente que não renderizou', 'alerta no lugar dele'],
            ['Falha ao buscar opções ou dados', 'no estado de erro do próprio componente'],
          ]}
        />
      </Section>

      <Section title="Quando checar">
        <Points
          items={[
            'No campo, ao sair dele, preenchido ou não.',
            'No envio, o que só o servidor sabe.',
            'Aviso não é erro: erro pede ação imediata, aviso é recomendação.',
          ]}
        />
      </Section>

      <Section title="Falha inesperada">
        <div className="demo">
          <div className="cs-full">
            <Alert type="error" header="Não foi possível carregar o painel" action={<Button>Tentar de novo</Button>} statusIconAriaLabel="Erro">
              Atualize a página. Se continuar, envie o detalhe a seguir ao suporte.
              <ExpandableSection headerText="Detalhe técnico">
                <code>TypeError: Cannot read properties of undefined</code>
              </ExpandableSection>
            </Alert>
          </div>
        </div>
        <Points
          items={[
            'Mensagem de máquina nunca é o texto principal: fica numa seção expansível.',
            'Não prometa que a equipe já foi avisada se não houver rastreamento automático.',
            'Não culpe quem está usando.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/errors/' }

export default page
