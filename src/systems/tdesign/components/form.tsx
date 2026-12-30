import { Button, Checkbox, Form, Input, Select, type FormProps } from 'tdesign-react'
import { useState } from 'react'
import { flag, jsx, line, propTable, raw, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { disabledDoc, example, lines } from '../kit'

const { FormItem } = Form

const PLANS = [
  { label: 'Individual', value: 'um' },
  { label: 'Equipe', value: 'time' },
]

function Demo({ values: v }: { values: Values }) {
  const [form] = Form.useForm()
  const [sent, setSent] = useState('')
  return (
    <div className="td-full" style={{ maxWidth: v.layout === 'inline' ? undefined : 420, margin: '0 auto' }}>
      <Form
        form={form}
        layout={v.layout as FormProps['layout']}
        labelAlign={v.align as FormProps['labelAlign']}
        colon={v.colon as boolean}
        requiredMark={v.mark as boolean}
        statusIcon={v.icon as boolean}
        showErrorMessage={v.messages as boolean}
        disabled={v.disabled as boolean}
        readonly={v.readonly as boolean}
        resetType="initial"
        onValuesChange={() => setSent('')}
        onSubmit={({ validateResult }) => setSent(validateResult === true ? 'Tudo certo: formulário enviado.' : '')}
      >
        <FormItem label="Nome" name="nome" rules={[{ required: true }]}>
          <Input />
        </FormItem>
        <FormItem label="E-mail" name="email" rules={[{ required: true }, { email: true }]}>
          <Input />
        </FormItem>
        <FormItem label="Plano" name="plano" initialData="um">
          <Select options={PLANS} />
        </FormItem>
        {v.layout !== 'inline' && (
          <FormItem name="aceite" initialData={false} style={{ marginBottom: 16 }}>
            <Checkbox>Quero receber novidades</Checkbox>
          </FormItem>
        )}
        <FormItem style={{ marginBottom: 0 }}>
          <span className="row">
            <Button type="submit">Enviar</Button>
            <Button type="reset" theme="default" variant="outline">
              Limpar
            </Button>
          </span>
        </FormItem>
      </Form>
      <p role="status" style={{ color: 'var(--td-success-color)', textAlign: 'center', minHeight: 20, margin: '8px 0 0' }}>
        {sent}
      </p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('layout', 'Disposição', 'vertical', [['vertical', 'Um por linha'], ['inline', 'Na mesma linha']], { prop: 'layout' }),
    choice('align', 'Rótulos', 'right', [['right', 'Direita'], ['left', 'Esquerda'], ['top', 'Em cima']], { prop: 'labelAlign' }),
    bool('mark', 'Marca de obrigatório', true, { prop: 'requiredMark' }),
    bool('colon', 'Dois-pontos', false, { prop: 'colon' }),
    bool('icon', 'Ícone do resultado', false, { prop: 'statusIcon' }),
    bool('messages', 'Mensagens de erro', true, { prop: 'showErrorMessage' }),
    bool('readonly', 'Somente leitura'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Form <b>reúne campos, confere o que foi preenchido</b> e envia tudo junto.</>}
      sections={[
        {
          title: 'Ordem vertical para o que tem sequência',
          good: {
            caption: 'Os campos seguem a ordem em que se pensa neles.',
            node: (
              <Form labelAlign="top" className="td-field">
                <FormItem label="CEP">
                  <Input />
                </FormItem>
                <FormItem label="Número" style={{ marginBottom: 0 }}>
                  <Input />
                </FormItem>
              </Form>
            ),
          },
          bad: {
            caption: 'Muitos campos ligados numa linha só se atropelam.',
            node: (
              <Form layout="inline" labelAlign="top">
                {['CEP', 'Rua', 'Número', 'Bairro', 'Cidade'].map((label) => (
                  <FormItem key={label} label={label} style={{ width: 70 }}>
                    <Input />
                  </FormItem>
                ))}
              </Form>
            ),
          },
        },
      ]}
      tips={['Na mesma linha só quando há pouca altura e o formulário é simples.', 'Numa página inteira, o formulário costuma ficar na área de conteúdo, à direita do menu.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Form', 'Input'],
      setup: lines('const [form] = Form.useForm()'),
      body: jsx(
        'Form',
        [
          line('form={form}'),
          str('layout', v.layout, 'vertical'),
          str('align', v.align, 'right', 'labelAlign'),
          raw('mark', !v.mark, 'requiredMark={false}'),
          flag('colon', v.colon),
          flag('icon', v.icon, 'statusIcon'),
          raw('messages', !v.messages, 'showErrorMessage={false}'),
          flag('readonly', v.readonly),
          flag('disabled', v.disabled),
          line('onSubmit={({ validateResult }) => validateResult === true && console.log(form.getFieldsValue(true))}'),
        ],
        lines(
          '<Form.FormItem label="Nome" name="nome" rules={[{ required: true }]}>',
          '  <Input />',
          '</Form.FormItem>',
          '<Form.FormItem label="E-mail" name="email" rules={[{ required: true }, { email: true }]}>',
          '  <Input />',
          '</Form.FormItem>',
          '<Form.FormItem>',
          '  <Button type="submit">Enviar</Button>',
          '</Form.FormItem>',
        ),
      ),
    }),
  props: propTable<FormProps>()([
    { name: 'form', type: 'FormInstanceFunctions', default: '—', description: 'Vem de Form.useForm(): ler, escrever e validar.' },
    { name: 'layout', type: "'vertical' | 'inline'", default: "'vertical'", description: 'Disposição dos itens.' },
    { name: 'labelAlign', type: "'left' | 'right' | 'top'", default: "'right'", description: 'Posição do rótulo.' },
    { name: 'labelWidth', type: 'string | number', default: "'100px'", description: 'Largura dos rótulos.' },
    { name: 'rules', type: 'FormRules', default: '—', description: 'Regras por nome de campo.' },
    { name: 'requiredMark', type: 'boolean', default: '—', description: 'Asterisco nos obrigatórios.' },
    { name: 'colon', type: 'boolean', default: 'false', description: 'Dois-pontos no rótulo.' },
    { name: 'statusIcon', type: 'boolean | TNode', default: '—', description: 'Ícone do resultado da conferência.' },
    { name: 'showErrorMessage', type: 'boolean', default: 'true', description: 'Texto do erro abaixo do campo.' },
    { name: 'scrollToFirstError', type: "'' | 'smooth' | 'auto'", default: '—', description: 'Rola até o primeiro erro.' },
    { name: 'resetType', type: "'empty' | 'initial'", default: "'empty'", description: 'Limpar esvazia ou volta ao começo.' },
    { name: 'readonly', type: 'boolean', default: '—', description: 'Mostra sem deixar mudar.' },
    disabledDoc,
    { name: 'onSubmit', type: '(context) => void', default: '—', description: 'Enviou; validateResult diz se passou.' },
    { name: 'onValuesChange', type: '(changed, all) => void', default: '—', description: 'Mudou algum valor.' },
  ]),
}

export default doc
