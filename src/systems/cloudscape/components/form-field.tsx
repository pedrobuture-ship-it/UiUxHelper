import { useState } from 'react'
import Button from '@cloudscape-design/components/button'
import FormField, { type FormFieldProps } from '@cloudscape-design/components/form-field'
import Input from '@cloudscape-design/components/input'
import Link from '@cloudscape-design/components/link'
import { line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [value, setValue] = useState('pedidos')
  const s = (key: string) => String(values[key]) || undefined
  return (
    <div className="cs-field">
      <FormField
        label={s('label')}
        description={s('description')}
        constraintText={s('constraintText')}
        errorText={s('errorText')}
        warningText={s('warningText')}
        info={values.info ? <Link variant="info">Info</Link> : undefined}
        secondaryControl={values.secondary ? <Button>Remover</Button> : undefined}
        stretch={values.stretch as boolean}
      >
        <Input value={value} onChange={({ detail }) => setValue(detail.value)} />
      </FormField>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Nome da fila'),
    txt('description', 'Descrição', 'Aparece no topo da lista de filas.'),
    txt('constraintText', 'Regra', 'De 3 a 80 caracteres.'),
    txt('errorText', 'Erro', ''),
    txt('warningText', 'Alerta', '', { hint: 'O erro tem prioridade sobre o alerta.' }),
    bool('info', 'Link de informação', false, { prop: 'info' }),
    bool('secondary', 'Controle ao lado', false, { prop: 'secondaryControl' }),
    bool('stretch', 'Largura total'),
  ],
  Preview: ({ values }) => <NoNavigation className="cs-wide" style={{ display: 'flex', justifyContent: 'center' }}><Demo values={values} /></NoNavigation>,
  Usage: () => (
    <Usage
      intro={
        <>
          FormField dá <b>rótulo, ajuda e validação</b> a qualquer controle, e liga o texto ao campo para o leitor de tela.
        </>
      }
      sections={[
        {
          title: 'Rótulo',
          good: { caption: 'Curto, até três palavras, sem artigo.', node: <FormField label="Nome da fila"><Input value="" onChange={() => {}} /></FormField> },
          bad: { caption: 'Uma frase inteira no lugar do rótulo.', node: <FormField label="Digite aqui o nome que você quer dar para a sua fila"><Input value="" onChange={() => {}} /></FormField> },
        },
        {
          title: 'Erro',
          good: { caption: 'Diz como resolver.', node: <FormField label="Nome da fila" errorText="Use só letras, números e hífen."><Input value="fila nova!" onChange={() => {}} /></FormField> },
          bad: { caption: 'Não ajuda.', node: <FormField label="Nome da fila" errorText="Valor inválido."><Input value="fila nova!" onChange={() => {}} /></FormField> },
        },
      ]}
    />
  ),
  code: (v) => {
    const attr = (key: string, name = key) => on(key, v[key], `  ${name}={${JSON.stringify(v[key])}}`)
    return example({
      imports: ['FormField', 'Input', ...(v.info ? ['Link'] : []), ...(v.secondary ? ['Button'] : [])],
      extraImports: [useStateImport],
      setup: ["const [value, setValue] = useState('pedidos')", ''],
      body: [
        line('<FormField'),
        attr('label'),
        attr('description'),
        attr('constraintText'),
        attr('errorText'),
        attr('warningText'),
        on('info', v.info, '  info={<Link variant="info">Info</Link>}'),
        on('secondary', v.secondary, '  secondaryControl={<Button>Remover</Button>}'),
        on('stretch', v.stretch, '  stretch'),
        line('>'),
        line('  <Input value={value} onChange={({ detail }) => setValue(detail.value)} />'),
        line('</FormField>'),
      ],
    })
  },
  props: propTable<FormFieldProps>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo do campo.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Explicação acima do controle.' },
    { name: 'constraintText', type: 'ReactNode', default: '—', description: 'Regra de preenchimento, abaixo.' },
    { name: 'errorText', type: 'ReactNode', default: '—', description: 'Mensagem de erro; marca o controle.' },
    { name: 'warningText', type: 'ReactNode', default: '—', description: 'Mensagem de alerta.' },
    { name: 'info', type: 'ReactNode', default: '—', description: 'Link que abre a ajuda.' },
    { name: 'secondaryControl', type: 'ReactNode', default: '—', description: 'Elemento ao lado do controle.' },
    { name: 'stretch', type: 'boolean', default: 'false', description: 'Ocupa toda a largura.' },
    { name: 'characterCountText', type: 'string', default: '—', description: 'Contagem de caracteres, ao lado da regra.' },
  ]),
}

export default doc
