import { Button, Form, Input, Space } from 'antd'
import { useState } from 'react'
import { Cards, Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

type Layout = 'vertical' | 'horizontal' | 'inline'

function Page() {
  const [layout, setLayout] = useState<Layout>('vertical')
  const [sent, setSent] = useState(false)

  return (
    <>
      <p>
        A página de formulário deve deixar claro <b>o que se pede</b>, o que cada campo causa e como voltar atrás. Três metas:
        eficiência, clareza e segurança.
      </p>

      <Section title="Experimente">
        <Segmented<Layout> label="Disposição" value={layout} options={[['vertical', 'Rótulo em cima'], ['horizontal', 'Ao lado'], ['inline', 'Em linha']]} onChange={setLayout} />
        <Form
          key={layout}
          name={`modelo-${layout}`}
          layout={layout}
          labelCol={layout === 'horizontal' ? { span: 6 } : undefined}
          onFinish={() => setSent(true)}
          onValuesChange={() => setSent(false)}
          style={{ maxWidth: 480 }}
        >
          <Form.Item label="Nome" name="name" rules={[{ required: true, message: 'Informe o nome.' }]}>
            <Input autoComplete="off" />
          </Form.Item>
          <Form.Item label="E-mail" name="email" rules={[{ required: true, type: 'email', message: 'Informe um e-mail válido.' }]}>
            <Input autoComplete="off" />
          </Form.Item>
          <Form.Item label={layout === 'horizontal' ? ' ' : undefined} colon={false}>
            <Space>
              <Button type="primary" htmlType="submit">
                Salvar
              </Button>
              <Button htmlType="reset">Limpar</Button>
            </Space>
          </Form.Item>
        </Form>
        <p role="status">{sent ? 'Salvo.' : ''}</p>
      </Section>

      <Section title="Quanto há para preencher?">
        <Cards
          items={[
            { title: 'Pouco', text: 'Tudo numa tela, sem grupos.' },
            { title: 'Médio', text: 'Grupos com título, no mesmo cartão ou em vários.' },
            { title: 'Complexo', text: 'Dividir em passos, abas ou salvar por partes.' },
          ]}
        />
      </Section>

      <Section title="Fazer e evitar">
        <Points
          items={[
            'O mesmo tipo de dado sempre com o mesmo componente.',
            'Rótulos curtos e conhecidos; termo raro ganha uma explicação ao lado.',
            'Dica no campo não repete o rótulo ("Nome": "Digite o nome" não ajuda).',
            'Erro junto do campo, até ser corrigido.',
            'Ofereça desfazer, limpar ou cancelar e, em formulários longos, salvar parcial.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/research-form' }

export default page
