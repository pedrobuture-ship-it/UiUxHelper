import { Button, Empty, type EmptyProps } from 'tdesign-react'
import { jsx, propTable, raw, str } from '../../code'
import { bool, select, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const TEXTS: Record<string, [string, string]> = {
  empty: ['Nenhum projeto', 'Crie o primeiro para começar.'],
  success: ['Tudo certo', 'O pedido foi enviado.'],
  fail: ['Não deu certo', 'Tente enviar de novo.'],
  'network-error': ['Sem conexão', 'Confira a rede e tente de novo.'],
  maintenance: ['Em manutenção', 'Voltamos em instantes.'],
}

const Demo = ({ values: v }: { values: Values }) => {
  const [title, description] = TEXTS[String(v.type)]
  return (
    <Empty
      type={v.type as EmptyProps['type']}
      title={v.title ? title : undefined}
      description={v.description ? description : undefined}
      size={v.size as EmptyProps['size']}
      action={v.action ? <Button>{v.type === 'empty' ? 'Criar projeto' : 'Continuar'}</Button> : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    select('type', 'Situação', 'empty', [['empty', 'Sem dados'], ['success', 'Sucesso'], ['fail', 'Falha'], ['network-error', 'Sem conexão'], ['maintenance', 'Manutenção']], { prop: 'type' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    bool('title', 'Título', true, { prop: 'title' }),
    bool('description', 'Explicação', true, { prop: 'description' }),
    bool('action', 'Ação', true, { prop: 'action' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>Empty ocupa o lugar do conteúdo quando <b>não há nada para mostrar</b> e indica o que fazer.</>}
      sections={[
        {
          title: 'Ofereça o próximo passo',
          good: { caption: 'Diz o que falta e como resolver.', node: <Empty size="small" title="Nenhum projeto" action={<Button size="small">Criar projeto</Button>} /> },
          bad: { caption: 'Só informar o vazio deixa a pessoa parada.', node: <Empty size="small" description="Sem dados" /> },
        },
      ]}
      tips={['A diretriz pede texto compreensível de no máximo duas linhas.']}
    />
  ),
  code: (v) => {
    const [title, description] = TEXTS[String(v.type)]
    return example({
      imports: v.action ? ['Empty', 'Button'] : ['Empty'],
      body: jsx('Empty', [
        str('type', v.type, 'empty'),
        raw('title', v.title, `title="${title}"`),
        raw('description', v.description, `description="${description}"`),
        str('size', v.size, 'medium'),
        raw('action', v.action, `action={<Button>${v.type === 'empty' ? 'Criar projeto' : 'Continuar'}</Button>}`),
      ]),
    })
  },
  props: propTable<EmptyProps>()([
    { name: 'type', type: "'empty' | 'success' | 'fail' | 'network-error' | 'maintenance'", default: "'empty'", description: 'Situação, com a ilustração dela.' },
    { name: 'title', type: 'TNode', default: '—', description: 'Título.' },
    { name: 'description', type: 'TNode', default: '—', description: 'Explicação.' },
    { name: 'image', type: 'TNode | ImageProps', default: '—', description: 'Ilustração própria.' },
    { name: 'imageStyle', type: 'Styles', default: '—', description: 'Estilo da ilustração.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho.' },
    { name: 'action', type: 'TElement', default: '—', description: 'Botão do próximo passo.' },
  ]),
}

export default doc
