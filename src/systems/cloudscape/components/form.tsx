import { useState } from 'react'
import Button from '@cloudscape-design/components/button'
import Form, { type FormProps } from '@cloudscape-design/components/form'
import FormField from '@cloudscape-design/components/form-field'
import Header from '@cloudscape-design/components/header'
import Input from '@cloudscape-design/components/input'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport, opt } from '../kit'

function Demo({ values }: { values: Values }) {
  const [name, setName] = useState('pedidos-novos')
  return (
    <form className="cs-wide" onSubmit={(e) => e.preventDefault()}>
      <Form
        header={values.header ? <Header variant="h2">{String(values.title)}</Header> : undefined}
        errorText={opt(values.errorText)}
        errorIconAriaLabel="Erro"
        actions={
          <SpaceBetween direction="horizontal" size="xs">
            <Button variant="link" formAction="none">Cancelar</Button>
            <Button variant="primary" loading={values.loading as boolean}>Criar fila</Button>
          </SpaceBetween>
        }
        secondaryActions={values.secondary ? <Button formAction="none">Salvar rascunho</Button> : undefined}
      >
        <FormField label="Nome da fila">
          <Input value={name} onChange={({ detail }) => setName(detail.value)} />
        </FormField>
      </Form>
    </form>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('header', 'Cabeçalho', true),
    txt('title', 'Título', 'Criar fila', { prop: 'header' }),
    txt('errorText', 'Erro do formulário', '', { hint: 'Erro que não pertence a um campo só, como uma falha do servidor.' }),
    bool('secondary', 'Ação secundária à esquerda', false, { prop: 'secondaryActions' }),
    bool('loading', 'Enviando', false, { prop: 'actions' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Form organiza os campos, o <b>erro geral</b> e as ações de envio. Cada campo continua dentro de um FormField.
        </>
      }
      sections={[
        {
          title: 'Ações no fim',
          good: { caption: 'Cancelar discreto e um primário que diz o que faz.', node: <SpaceBetween direction="horizontal" size="xs"><Button variant="link">Cancelar</Button><Button variant="primary">Criar fila</Button></SpaceBetween> },
          bad: { caption: 'Dois botões iguais e um rótulo genérico.', node: <SpaceBetween direction="horizontal" size="xs"><Button>Cancelar</Button><Button>Enviar</Button></SpaceBetween> },
        },
      ]}
      tips={['Se houver alterações não salvas, confirme antes de sair.', 'A variante full-page vai como primeiro elemento do conteúdo do App layout.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Form', 'FormField', 'Input', 'SpaceBetween', ...(v.header ? ['Header'] : [])],
      extraImports: [useStateImport],
      setup: ["const [name, setName] = useState('pedidos-novos')", ''],
      body: [
        '<form onSubmit={(e) => e.preventDefault()}>',
        '  <Form',
        on('header', v.header, `    header={<Header variant="h2">{${JSON.stringify(v.title)}}</Header>}`),
        on('errorText', v.errorText, `    errorText={${JSON.stringify(v.errorText)}}`),
        '    actions={',
        '      <SpaceBetween direction="horizontal" size="xs">',
        '        <Button variant="link" formAction="none">Cancelar</Button>',
        line(`        <Button variant="primary"${v.loading ? ' loading' : ''}>Criar fila</Button>`, v.loading ? 'loading' : undefined),
        '      </SpaceBetween>',
        '    }',
        on('secondary', v.secondary, '    secondaryActions={<Button formAction="none">Salvar rascunho</Button>}'),
        '  >',
        '    <FormField label="Nome da fila">',
        '      <Input value={name} onChange={({ detail }) => setName(detail.value)} />',
        '    </FormField>',
        '  </Form>',
        '</form>',
      ],
    }),
  props: propTable<FormProps>()([
    { name: 'header', type: 'ReactNode', default: '—', description: 'Cabeçalho, normalmente um Header.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Os campos e contêineres.' },
    { name: 'actions', type: 'ReactNode', default: '—', description: 'Ações principais, no fim à direita.' },
    { name: 'secondaryActions', type: 'ReactNode', default: '—', description: 'Ações de apoio, à esquerda.' },
    { name: 'errorText', type: 'ReactNode', default: '—', description: 'Erro que vale para o formulário todo.' },
    { name: 'errorIconAriaLabel', type: 'string', default: '—', description: 'Nome do ícone de erro.' },
    { name: 'variant', type: "'embedded' | 'full-page'", default: "'full-page'", description: 'Formulário de página ou embutido.' },
  ]),
}

export default doc
