import { Steps, type StepsProps } from 'antd'
import { useEffect, useState } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const steps = [
  ['Cadastro', 'Seus dados'],
  ['Endereço', 'Onde entregar'],
  ['Pagamento', 'Como pagar'],
]

function Demo({ values: v }: { values: Values }) {
  const [current, setCurrent] = useState(Number(v.current))
  useEffect(() => setCurrent(Number(v.current)), [v.current])
  return (
    <div className="an-full">
      <Steps
        current={current}
        onChange={v.clickable ? setCurrent : undefined}
        type={v.type as StepsProps['type']}
        orientation={v.orientation as StepsProps['orientation']}
        titlePlacement={v.titlePlacement as StepsProps['titlePlacement']}
        size={v.size as StepsProps['size']}
        variant={v.variant as StepsProps['variant']}
        status={v.status as StepsProps['status']}
        percent={Number(v.percent) || undefined}
        responsive={false}
        items={steps.map(([title, content]) => ({ title, content: v.description ? content : undefined }))}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('current', 'Etapa atual', 1, [0, 2, 1], { hint: 'Conta a partir de zero.' }),
    select('type', 'Tipo', 'default', [
      ['default', 'Padrão'],
      ['navigation', 'Navegação', 'Cada etapa como uma aba larga.'],
      ['dot', 'Pontos', 'Discreto, para históricos.'],
      ['panel', 'Painel', 'Blocos preenchidos, com cara de funil.'],
    ]),
    choice('orientation', 'Direção', 'horizontal', [
      ['horizontal', 'Linha'],
      ['vertical', 'Coluna'],
    ]),
    choice('titlePlacement', 'Título', 'horizontal', [
      ['horizontal', 'Ao lado'],
      ['vertical', 'Abaixo'],
    ]),
    choice('size', 'Tamanho', 'medium', [
      ['small', 'P'],
      ['medium', 'M'],
    ]),
    choice('variant', 'Preenchimento', 'filled', [
      ['filled', 'Cheio'],
      ['outlined', 'Borda'],
    ]),
    choice('status', 'Situação da atual', 'process', [
      ['process', 'Em andamento'],
      ['error', 'Com erro', 'Algo nesta etapa precisa de correção.'],
      ['finish', 'Concluída'],
    ]),
    range('percent', 'Andamento da etapa (%)', 0, [0, 100, 10], { hint: 'Anel no tipo padrão; 0 não mostra.' }),
    bool('description', 'Descrição', true, { prop: 'items' }),
    bool('clickable', 'Clicável', false, { prop: 'onChange' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Mostra o caminho de uma tarefa feita <b>em ordem</b> e em que ponto a pessoa está.
        </>
      }
      sections={[
        {
          title: 'Quando dividir',
          good: {
            caption: 'Poucas etapas, cada uma com um nome curto.',
            node: <Steps size="small" current={1} responsive={false} items={[{ title: 'Dados' }, { title: 'Revisão' }]} />,
          },
          bad: { caption: 'Uma tarefa de um passo só não pede Steps.', node: <Steps size="small" current={0} items={[{ title: 'Salvar' }]} /> },
        },
      ]}
      tips={['Marque a etapa com erro e diga o que corrigir.', 'Com responsive (o padrão), a barra fica vertical em telas estreitas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Steps'],
      setup: [
        line('const items = [', 'description'),
        ...steps.map(([title, content]) => line(`  { title: '${title}'${v.description ? `, content: '${content}'` : ''} },`, 'description')),
        ...lines(']', ''),
      ],
      body: jsx('Steps', [
        line(`current={${v.current}}`, 'current'),
        str('type', v.type, 'default'),
        str('orientation', v.orientation, 'horizontal'),
        str('titlePlacement', v.titlePlacement, 'horizontal'),
        str('size', v.size, 'medium'),
        str('variant', v.variant, 'filled'),
        str('status', v.status, 'process'),
        num('percent', v.percent, 0),
        flag('clickable', v.clickable, 'onChange={(etapa) => console.log(etapa)}'),
        line('items={items}'),
      ]),
    }),
  props: propTable<StepsProps>()([
    { name: 'items', type: '{ title, content, subTitle, icon, status, disabled }[]', default: '[]', description: 'As etapas.' },
    { name: 'current', type: 'number', default: '0', description: 'Etapa atual, a partir de zero.' },
    { name: 'status', type: "'wait' | 'process' | 'finish' | 'error'", default: "'process'", description: 'Situação da atual.' },
    { name: 'type', type: "'default' | 'dot' | 'inline' | 'navigation' | 'panel'", default: "'default'", description: 'Desenho.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'titlePlacement', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Onde o título fica.' },
    { name: 'size', type: "'small' | 'medium'", default: "'medium'", description: 'Tamanho.' },
    { name: 'variant', type: "'filled' | 'outlined'", default: "'filled'", description: 'Preenchimento dos marcadores.' },
    { name: 'percent', type: 'number', default: '—', description: 'Anel de andamento na etapa atual.' },
    { name: 'responsive', type: 'boolean', default: 'true', description: 'Vira vertical em telas estreitas.' },
    { name: 'onChange', type: '(current) => void', default: '—', description: 'Torna as etapas clicáveis.' },
  ]),
}

export default doc
