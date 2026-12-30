import { Button } from '@astryxdesign/core/Button'
import { FormLayout, type FormLayoutProps } from '@astryxdesign/core/FormLayout'
import { TextInput } from '@astryxdesign/core/TextInput'
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('direction', 'Arranjo', 'vertical', [['vertical', 'Em coluna'], ['horizontal', 'Lado a lado'], ['horizontal-labels', 'Rótulos à esquerda']]),
    choice('defaultOptionality', 'Regra do formulário', '', [['', 'Sem regra'], ['required', 'Tudo obrigatório', 'Só o opcional é marcado.'], ['optional', 'Tudo opcional', 'Só o obrigatório é marcado.']]),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', maxWidth: 520 }}>
      <FormLayout direction={values.direction as FormLayoutProps['direction']} defaultOptionality={(values.defaultOptionality || undefined) as FormLayoutProps['defaultOptionality']}>
        <TextInput label="Nome" value="" onChange={() => {}} isRequired />
        <TextInput label="Apelido" value="" onChange={() => {}} isOptional />
        <Button label="Salvar" variant="primary" />
      </FormLayout>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>FormLayout dá aos campos o <b>mesmo espaço e direção</b>, e evita repetir "obrigatório" em todos.</>}
      sections={[
        {
          title: 'Uma coluna',
          good: {
            caption: 'Uma coluna se lê de cima para baixo sem pular.',
            node: (
              <FormLayout>
                <TextInput label="Cidade" value="" onChange={() => {}} />
                <TextInput label="Estado" value="" onChange={() => {}} />
              </FormLayout>
            ),
          },
          bad: {
            caption: 'Lado a lado, campos sem relação confundem a ordem.',
            node: (
              <FormLayout direction="horizontal">
                <TextInput label="Senha" value="" onChange={() => {}} />
                <TextInput label="Apelido" value="" onChange={() => {}} />
              </FormLayout>
            ),
          },
        },
      ]}
      tips={['Lado a lado só para o que é um conjunto, como cidade e estado.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'FormLayout', 'TextInput'],
      body: jsx(
        'FormLayout',
        [str('direction', v.direction, 'vertical'), str('defaultOptionality', v.defaultOptionality, '')],
        [line('<TextInput label="Nome" value="" onChange={() => {}} isRequired />'), line('<TextInput label="Apelido" value="" onChange={() => {}} isOptional />'), line('<Button label="Salvar" variant="primary" />')],
      ),
    }),
  props: propTable<FormLayoutProps>()([
    { name: 'direction', type: "'vertical' | 'horizontal' | 'horizontal-labels'", default: "'vertical'", description: 'Arranjo dos campos.' },
    { name: 'defaultOptionality', type: "'optional' | 'required'", default: '—', description: 'O estado comum, que deixa de ser marcado.' },
    { name: 'defaultEntryErrorBehavior', type: "'complete' | 'blur-or-enter'", default: '—', description: 'Quando campos de data e número mostram erro.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Os campos.' },
  ]),
}

export default doc
