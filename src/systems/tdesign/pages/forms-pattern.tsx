import { useState } from 'react'
import { Button, Form, Input, MessagePlugin, Textarea } from 'tdesign-react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { usePortal } from '../context'

const layouts = ['Vertical', 'Horizontal', 'Em linha'] as const
type Layout = (typeof layouts)[number]

function Page() {
  const [layout, setLayout] = useState<Layout>('Vertical')
  const attach = usePortal()

  return (
    <>
      <p>
        O formulário serve para <b>recolher e conferir informação</b>. Numa página inteira, o guia o coloca na área de
        conteúdo, à direita da navegação.
      </p>

      <Section title="Três arranjos">
        <Segmented label="Arranjo" value={layout} options={[...layouts]} onChange={setLayout} />
        <Form
          key={layout}
          layout={layout === 'Em linha' ? 'inline' : 'vertical'}
          labelAlign={layout === 'Horizontal' ? 'right' : 'top'}
          onSubmit={({ validateResult }) => {
            if (validateResult === true) MessagePlugin.success({ content: 'Cadastro salvo', attach })
          }}
        >
          <Form.FormItem label="Nome" name="name" rules={[{ required: true, message: 'Escreva o nome.' }]}>
            <Input placeholder="Seu nome" />
          </Form.FormItem>
          <Form.FormItem label="E-mail" name="email" rules={[{ required: true, message: 'Escreva o e-mail.' }, { email: true, message: 'Use o formato nome@dominio.com.' }]}>
            <Input placeholder="nome@exemplo.com" />
          </Form.FormItem>
          {layout !== 'Em linha' && (
            <Form.FormItem label="Observação" name="note">
              <Textarea placeholder="Opcional" />
            </Form.FormItem>
          )}
          <Form.FormItem>
            <div className="row">
              <Button type="submit">Salvar</Button>
              <Button type="reset" variant="outline" theme="default">
                Limpar
              </Button>
            </div>
          </Form.FormItem>
        </Form>
        <Cards
          items={[
            { title: 'Vertical', text: 'Quando os campos têm uma ordem lógica.' },
            { title: 'Horizontal', text: 'Quando a relação entre os campos é fraca e não é preciso guiar o olhar.' },
            { title: 'Em linha', text: 'Formulários simples, com pouco espaço na vertical.' },
          ]}
        />
      </Section>

      <Section title="Que controle usar">
        <Table
          head={['Situação', 'Componente']}
          rows={[
            ['Ligar e desligar, com efeito imediato', 'Switch (se houver risco, confirme num diálogo)'],
            ['Marcar opções que só valem ao enviar', 'Checkbox'],
            ['Texto longo e livre', 'Textarea (não serve para dado com formato)'],
            ['Níveis encadeados', 'Cascader, com até quatro níveis'],
            ['Datas com atalhos', 'DatePicker, com até cinco atalhos'],
          ]}
        />
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'Peça só o necessário.',
            'Ponha a mensagem de erro junto do campo e diga como corrigir.',
            'Deixe a ação principal destacada e uma só por formulário.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/components/form' }

export default page
