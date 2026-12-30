import { App, Button, Checkbox, Form, Input, type FormProps } from 'antd'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { type FieldVariant, type Size, disabledDoc, example, fieldVariant, lines, sizeControl, sizeDoc, variantDoc } from '../kit'

const marks = { sim: true, opcional: 'optional', nao: false } as const
type Data = { nome?: string; email?: string; termos?: boolean }

function Demo({ values: v }: { values: Values }) {
  const { message } = App.useApp()
  const layout = v.layout as FormProps['layout']
  return (
    <Form<Data>
      key={`${v.layout}`}
      className={layout === 'inline' ? 'an-full' : 'an-wide'}
      name={`cadastro-${v.layout}`}
      layout={layout}
      labelCol={layout === 'horizontal' ? { span: 7 } : undefined}
      requiredMark={marks[v.requiredMark as keyof typeof marks]}
      colon={v.colon as boolean}
      size={v.size as Size}
      variant={v.variant as FieldVariant}
      disabled={v.disabled as boolean}
      validateTrigger={v.onBlur ? 'onBlur' : 'onChange'}
      scrollToFirstError
      onFinish={(data) => message.success(`Cadastro de ${data.nome} enviado`)}
    >
      <Form.Item label="Nome" name="nome" rules={[{ required: true, message: 'Informe o nome' }]}>
        <Input autoComplete="off" />
      </Form.Item>
      <Form.Item
        label="E-mail"
        name="email"
        extra={v.help && layout !== 'inline' ? 'Usado só para enviar o comprovante.' : undefined}
        rules={[
          { required: true, message: 'Informe o e-mail' },
          { type: 'email', message: 'Confira o e-mail: falta algo como @dominio.com' },
        ]}
      >
        <Input autoComplete="off" />
      </Form.Item>
      <Form.Item name="termos" valuePropName="checked">
        <Checkbox>Aceito os termos</Checkbox>
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Enviar
        </Button>
      </Form.Item>
    </Form>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Leiaute', 'vertical', [
      ['vertical', 'Rótulo em cima', 'Funciona em qualquer largura.'],
      ['horizontal', 'Rótulo ao lado', 'Telas largas, com rótulos curtos.'],
      ['inline', 'Em linha', 'Filtros e buscas curtas.'],
    ]),
    choice('requiredMark', 'Marca de obrigatório', 'sim', [
      ['sim', 'Asterisco'],
      ['opcional', 'Marcar opcionais', 'Quando quase tudo é obrigatório.'],
      ['nao', 'Nenhuma'],
    ]),
    bool('colon', 'Dois-pontos', true, { hint: 'Só com o rótulo ao lado.' }),
    bool('help', 'Texto de ajuda', false, { prop: 'extra' }),
    bool('onBlur', 'Validar ao sair do campo', false, { prop: 'validateTrigger' }),
    sizeControl(),
    fieldVariant(),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          <code>Form</code> guarda os valores, valida pelas <code>rules</code> e mostra os erros. Cada campo vai dentro de um{' '}
          <code>Form.Item</code> com <code>name</code>.
        </>
      }
      sections={[
        {
          title: 'Mensagem de erro',
          good: {
            caption: 'Diz o que corrigir.',
            node: (
              <Form layout="vertical">
                <Form.Item label="CEP" validateStatus="error" help="O CEP tem 8 números" style={{ margin: 0 }}>
                  <Input aria-label="CEP" defaultValue="8001" />
                </Form.Item>
              </Form>
            ),
          },
          bad: {
            caption: '"Campo inválido" não ajuda.',
            node: (
              <Form layout="vertical">
                <Form.Item label="CEP" validateStatus="error" help="Campo inválido" style={{ margin: 0 }}>
                  <Input aria-label="CEP" defaultValue="8001" />
                </Form.Item>
              </Form>
            ),
          },
        },
      ]}
      tips={[
        'Caixas e chaves precisam de valuePropName="checked".',
        'Valores iniciais vão em initialValues do Form, não em defaultValue do campo.',
        'Para ler ou mudar valores por fora, use Form.useForm().',
      ]}
    />
  ),
  code: (v) => {
    const horizontal = v.layout === 'horizontal'
    return example({
      imports: ['Button', 'Checkbox', 'Form', 'Input'],
      body: jsx(
        'Form',
        [
          str('layout', v.layout, 'horizontal'),
          horizontal && { key: 'layout', text: 'labelCol={{ span: 7 }}' },
          v.requiredMark === 'opcional' && { key: 'requiredMark', text: 'requiredMark="optional"' },
          v.requiredMark === 'nao' && { key: 'requiredMark', text: 'requiredMark={false}' },
          !v.colon && { key: 'colon', text: 'colon={false}' },
          str('size', v.size, 'medium'),
          str('variant', v.variant, 'outlined'),
          !!v.onBlur && { key: 'onBlur', text: 'validateTrigger="onBlur"' },
          flag('disabled', v.disabled),
          line('onFinish={(dados) => console.log(dados)}'),
        ],
        [
          ...lines("<Form.Item label=\"Nome\" name=\"nome\" rules={[{ required: true, message: 'Informe o nome' }]}>", '  <Input />', '</Form.Item>'),
          line('<Form.Item', 'help'),
          line('  label="E-mail"'),
          line('  name="email"'),
          ...(v.help ? [line('  extra="Usado só para enviar o comprovante."', 'help')] : []),
          ...lines(
            "  rules={[{ required: true, message: 'Informe o e-mail' }, { type: 'email', message: 'Confira o e-mail' }]}",
            '>',
            '  <Input />',
            '</Form.Item>',
            '<Form.Item name="termos" valuePropName="checked">',
            '  <Checkbox>Aceito os termos</Checkbox>',
            '</Form.Item>',
            '<Form.Item>',
            '  <Button type="primary" htmlType="submit">Enviar</Button>',
            '</Form.Item>',
          ),
        ],
      ),
    })
  },
  props: propTable<FormProps>()([
    { name: 'layout', type: "'horizontal' | 'vertical' | 'inline'", default: "'horizontal'", description: 'Posição dos rótulos.' },
    { name: 'form', type: 'FormInstance', default: '—', description: 'Instância do Form.useForm().' },
    { name: 'initialValues', type: 'object', default: '—', description: 'Valores de partida.' },
    { name: 'requiredMark', type: "boolean | 'optional' | função", default: 'true', description: 'Marca de obrigatório.' },
    { name: 'colon', type: 'boolean', default: 'true', description: 'Dois-pontos no rótulo ao lado.' },
    { name: 'labelCol', type: 'ColProps', default: '—', description: 'Largura da coluna de rótulos.' },
    { name: 'validateTrigger', type: 'string | string[]', default: "'onChange'", description: 'Quando validar.' },
    { name: 'scrollToFirstError', type: 'boolean | objeto', default: 'false', description: 'Rola até o primeiro erro.' },
    { name: 'onFinish', type: '(values) => void', default: '—', description: 'Envio válido.' },
    { name: 'onFinishFailed', type: '(info) => void', default: '—', description: 'Envio com erro.' },
    sizeDoc,
    variantDoc,
    disabledDoc,
  ]),
}

export default doc
