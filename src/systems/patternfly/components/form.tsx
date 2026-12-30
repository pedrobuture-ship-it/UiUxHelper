import { useState } from 'react'
import { ActionGroup, Button, Checkbox, Form, FormGroup, FormHelperText, FormSection, HelperText, HelperTextItem, Popover, TextArea, TextInput, type FormProps } from '@patternfly/react-core'
import { QuestionCircleIcon } from '@patternfly/react-icons'
import { flag, jsx, line, propTable } from '../../code'
import { bool, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example, icons, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [name, setName] = useState('')
  const [touched, setTouched] = useState(false)
  const error = !!values.validate && touched && !/^[a-z0-9-]+$/.test(name)
  const help = values.labelHelp ? (
    <Popover headerContent="Nome do projeto" bodyContent="Aparece no endereço do projeto. Não muda depois de criado.">
      <Button variant="plain" hasNoPadding aria-label="Ajuda sobre o nome" icon={<QuestionCircleIcon />} />
    </Popover>
  ) : undefined
  const fields = (
    <>
      <FormGroup label="Nome do projeto" fieldId="pf-form-name" isRequired={values.required as boolean} labelHelp={help}>
        <TextInput id="pf-form-name" value={name} isRequired={values.required as boolean} validated={error ? 'error' : 'default'} onChange={(_, v) => setName(v)} onBlur={() => setTouched(true)} />
        <FormHelperText>
          <HelperText>
            <HelperTextItem variant={error ? 'error' : 'default'} screenReaderText="erro">{error ? 'Use letras minúsculas, números e hífens. Ex.: loja-web' : 'Letras minúsculas, números e hífens.'}</HelperTextItem>
          </HelperText>
        </FormHelperText>
      </FormGroup>
      <FormGroup label="Descrição" fieldId="pf-form-description">
        <TextArea id="pf-form-description" />
      </FormGroup>
    </>
  )
  return (
    <Form
      isHorizontal={values.isHorizontal as boolean}
      isWidthLimited={values.isWidthLimited as boolean}
      onSubmit={(e) => {
        e.preventDefault()
        setTouched(true)
      }}
    >
      {values.section ? <FormSection title={String(values.sectionTitle)} titleElement="h3">{fields}</FormSection> : fields}
      <FormGroup fieldId="pf-form-public" isStack>
        <Checkbox id="pf-form-public" label="Visível para toda a equipe" />
      </FormGroup>
      <ActionGroup>
        <Button type="submit">Criar projeto</Button>
        <Button variant="link">Cancelar</Button>
      </ActionGroup>
    </Form>
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('isHorizontal', 'Rótulos à esquerda', false, { hint: 'Só quando falta espaço vertical; no celular voltam para cima.' }),
    bool('isWidthLimited', 'Largura limitada', false),
    bool('required', 'Campo obrigatório', true, { prop: 'isRequired' }),
    bool('validate', 'Validar ao sair do campo', true, { prop: 'validated', hint: 'Saia do campo com um valor inválido para ver o erro.' }),
    bool('labelHelp', 'Ajuda no rótulo', false, { prop: 'labelHelp' }),
    bool('section', 'Seção com título', false, { prop: 'FormSection' }),
    txt('sectionTitle', 'Título da seção', 'Identificação', { prop: 'title' }),
  ],
  Preview: ({ values }) => (
    <div className="ptf-wide">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Formulário é para <b>coletar informação</b>. Rótulos ficam acima dos campos, o erro aparece junto do campo e
          os botões ficam embaixo, à esquerda.
        </>
      }
      sections={[
        {
          title: 'Rótulos',
          good: {
            caption: 'Rótulo sempre visível, curto e acima do campo.',
            node: (
              <Form>
                <FormGroup label="Nome completo" fieldId="pf-f-good">
                  <TextInput id="pf-f-good" />
                </FormGroup>
              </Form>
            ),
          },
          bad: { caption: 'O texto de exemplo some ao digitar e não substitui o rótulo.', node: <TextInput aria-label="Nome completo" placeholder="Nome completo" /> },
        },
        {
          title: 'Mensagem de erro',
          good: { caption: 'Diz o que houve e como corrigir.', node: <HelperText><HelperTextItem variant="error" screenReaderText="erro">Informe a data como DD/MM/AAAA.</HelperTextItem></HelperText> },
          bad: { caption: 'Não ajuda a resolver.', node: <HelperText><HelperTextItem variant="error" screenReaderText="erro">Entrada inválida.</HelperTextItem></HelperText> },
        },
      ]}
      tips={[
        'Marque só os obrigatórios com asterisco; se todos forem, avise uma vez no topo.',
        'Prefira uma coluna. Em páginas, a largura máxima sugerida é 880px.',
        'Formulário curto pode manter o envio desativado até estar completo; em formulário longo, não desative.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['ActionGroup', 'Button', 'Form', 'FormGroup', ...(v.validate ? ['FormHelperText', 'HelperText', 'HelperTextItem'] : []), ...(v.section ? ['FormSection'] : []), ...(v.labelHelp ? ['Popover'] : []), 'TextInput'],
      extraImports: [useStateImport, icons(!!v.labelHelp && 'QuestionCircleIcon')],
      setup: [line("const [name, setName] = useState('')"), ...(v.validate ? [line('const invalid = name !== "" && !/^[a-z0-9-]+$/.test(name)', 'validate')] : []), line('')],
      body: jsx(
        'Form',
        [flag('isHorizontal', v.isHorizontal), flag('isWidthLimited', v.isWidthLimited)],
        [
          ...(v.section ? [line(`<FormSection title=${attr(v.sectionTitle)}>`, 'section')] : []),
          line(`<FormGroup label="Nome do projeto" fieldId="name"${v.required ? ' isRequired' : ''}`, 'required'),
          ...(v.labelHelp ? [line('  labelHelp={<Popover bodyContent="Aparece no endereço."><Button variant="plain" aria-label="Ajuda" icon={<QuestionCircleIcon />} /></Popover>}', 'labelHelp')] : []),
          line('>'),
          line('  <TextInput id="name" value={name} onChange={(_, value) => setName(value)}'),
          line(v.validate ? "    validated={invalid ? 'error' : 'default'} />" : '  />', 'validate'),
          ...(v.validate
            ? [line('  <FormHelperText>', 'validate'), line('    <HelperText>', 'validate'), line("      <HelperTextItem variant={invalid ? 'error' : 'default'} screenReaderText=\"erro\">Letras minúsculas, números e hífens.</HelperTextItem>", 'validate'), line('    </HelperText>', 'validate'), line('  </FormHelperText>', 'validate')]
            : []),
          line('</FormGroup>'),
          ...(v.section ? [line('</FormSection>', 'section')] : []),
          line('<ActionGroup>'),
          line('  <Button type="submit">Criar projeto</Button>'),
          line('  <Button variant="link">Cancelar</Button>'),
          line('</ActionGroup>'),
        ],
      ),
    }),
  props: propTable<FormProps>()([
    { name: 'isHorizontal', type: 'boolean', default: 'false', description: 'Rótulos ao lado dos campos.' },
    { name: 'isWidthLimited', type: 'boolean', default: 'false', description: 'Limita a largura do formulário.' },
    { name: 'maxWidth', type: 'string', default: '—', description: 'Largura máxima, por exemplo "500px".' },
    { name: 'onSubmit', type: '(event) => void', default: '—', description: 'Envio do formulário.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'FormGroup (label, isRequired, labelHelp, labelInfo, fieldId), FormSection, FormFieldGroup e ActionGroup.' },
  ]),
}

export default doc
