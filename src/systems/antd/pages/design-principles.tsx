import { PlusOutlined } from '@ant-design/icons'
import { Button, Flex, Input, Spin, Typography } from 'antd'
import { useState } from 'react'
import { Points, Range, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

const principles = [
  ['proximity', 'Proximidade'],
  ['alignment', 'Alinhamento'],
  ['contrast', 'Contraste'],
  ['repetition', 'Repetição'],
  ['direct', 'Manipulação direta'],
  ['stay', 'Ficar na página'],
  ['lightweight', 'Leveza'],
  ['invitation', 'Convite'],
  ['transition', 'Transição'],
  ['reaction', 'Reação'],
] as const
type Id = (typeof principles)[number][0]

const text: Record<Id, { summary: string; points: string[] }> = {
  proximity: {
    summary: 'O que está perto é lido como um grupo; o que é separado, como coisas diferentes.',
    points: ['Três distâncias (pequena, média e grande) bastam para marcar a hierarquia.', 'Na vertical, o passo recomendado é de 8 em 8 pixels.'],
  },
  alignment: {
    summary: 'O olho segue linhas: um ponto de partida comum organiza sem precisar de bordas.',
    points: ['Textos curtos ou soltos pedem uma mesma margem de início.', 'Números à direita e com as mesmas casas decimais.'],
  },
  contrast: {
    summary: 'Diferença clara entre o principal e o resto. Contraste tímido não orienta.',
    points: ['Peso e tamanho separam título de corpo.', 'Uma ação primária por grupo de botões.'],
  },
  repetition: {
    summary: 'Elementos repetidos ensinam uma vez e valem em todo lugar.',
    points: ['Vale para linhas, cores, formatos e relações de espaço.'],
  },
  direct: {
    summary: 'Onde há saída, que haja entrada: editar no próprio lugar, sem abrir outra tela.',
    points: ['Edição no texto, arrastar e soltar.'],
  },
  stay: {
    summary: 'Resolver na mesma página sempre que der: cada troca de tela quebra a concentração.',
    points: ['Painéis, abas e detalhes embutidos.', 'Passos de um processo podem se revelar aos poucos, sem navegar.'],
  },
  lightweight: {
    summary: 'Ferramentas perto do que alteram e com área de clique generosa.',
    points: ['Sempre visíveis, reveladas ao passar o mouse ou ao alternar um modo.', 'A área clicável pode ser maior que o desenho.'],
  },
  invitation: {
    summary: 'Interação escondida não é usada: convide antes.',
    points: ['Convite fixo (texto, espaço vazio) ou no momento (ao passar o mouse).', 'Tours curtos, fáceis de sair e de rever.'],
  },
  transition: {
    summary: 'Movimento que explica o que mudou e mantém o contexto.',
    points: ['O que entra se apresenta, o que sai se despede, o resto fica quieto.', 'Ajuda a espera a parecer menor.'],
  },
  reaction: {
    summary: 'Toda ação recebe resposta.',
    points: ['Prévia e sugestões enquanto se digita previnem erros.', 'Indicadores de progresso mantêm a conversa durante a espera.'],
  },
}

function Demo({ id }: { id: Id }) {
  const [gap, setGap] = useState(24)
  const [title, setTitle] = useState('Clique no lápis para renomear')
  const [items, setItems] = useState(['Primeiro item'])
  const [busy, setBusy] = useState(false)

  if (id === 'proximity') {
    return (
      <>
        <Range label="Distância entre os grupos" value={gap} min={0} max={48} step={8} unit="px" onChange={setGap} />
        <Flex vertical gap={gap}>
          {['Contato', 'Entrega'].map((group) => (
            <Flex vertical gap={4} key={group}>
              <strong>{group}</strong>
              <span>Primeiro dado do grupo</span>
              <span>Segundo dado do grupo</span>
            </Flex>
          ))}
        </Flex>
      </>
    )
  }
  if (id === 'alignment') {
    return (
      <Flex vertical align="end" style={{ width: 160, fontVariantNumeric: 'tabular-nums' }}>
        {['1.280,00', '95,50', '12.004,90'].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </Flex>
    )
  }
  if (id === 'contrast') {
    return (
      <Flex gap={8}>
        <Button type="primary">Publicar</Button>
        <Button>Salvar rascunho</Button>
        <Button type="text">Cancelar</Button>
      </Flex>
    )
  }
  if (id === 'direct') {
    return <Typography.Paragraph editable={{ onChange: setTitle, tooltip: 'Renomear' }}>{title}</Typography.Paragraph>
  }
  if (id === 'invitation') {
    return (
      <Flex vertical gap={8} style={{ maxWidth: 320 }}>
        {items.map((item, i) => (
          <Input key={i} defaultValue={item} aria-label={`Item ${i + 1}`} />
        ))}
        <Button type="dashed" icon={<PlusOutlined />} onClick={() => setItems([...items, 'Novo item'])}>
          Adicionar item
        </Button>
      </Flex>
    )
  }
  if (id === 'reaction') {
    return (
      <Flex gap={12} align="center">
        <Button
          loading={busy}
          onClick={() => {
            setBusy(true)
            setTimeout(() => setBusy(false), 1500)
          }}
        >
          Enviar
        </Button>
        {busy && <Spin size="small" />}
        <span role="status">{busy ? 'Enviando…' : ''}</span>
      </Flex>
    )
  }
  return null
}

function Page() {
  const [id, setId] = useState<Id>('proximity')
  const current = text[id]
  return (
    <>
      <p>
        Os valores viram <b>princípios</b> de composição e de interação, que orientam qualquer tela antes da escolha do
        componente.
      </p>

      <Section title="Dez princípios">
        <Segmented<Id> label="Princípio" value={id} options={principles.map(([v, l]) => [v, l])} onChange={setId} />
        <p>
          <b>{current.summary}</b>
        </p>
        <Points items={current.points} />
        <Demo key={id} id={id} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/proximity' }

export default page
