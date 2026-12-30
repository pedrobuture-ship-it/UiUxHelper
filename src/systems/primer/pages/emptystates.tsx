import { Blankslate } from '@primer/react/experimental'
import { AlertIcon, BellIcon, RepoIcon } from '@primer/octicons-react'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  novo: { icon: RepoIcon, title: 'Crie seu primeiro repositório', text: 'É onde o código, as issues e o histórico do projeto ficam.', action: 'Criar repositório', link: 'Saiba mais sobre repositórios' },
  vazio: { icon: BellIcon, title: 'Nenhuma notificação', text: 'Quando algo precisar de você, aparece aqui.', action: undefined, link: undefined },
  erro: { icon: AlertIcon, title: 'Não foi possível carregar os repositórios', text: 'Nada foi apagado. Tente de novo em alguns minutos.', action: 'Tentar de novo', link: undefined },
}
type Case = keyof typeof cases

function Page() {
  const [kind, setKind] = useState<Case>('novo')
  const state = cases[kind]

  return (
    <>
      <p>
        Um estado vazio não é uma tela em branco: ele explica <b>por que</b> não há nada e <b>o que fazer</b>. O
        componente do Primer para isso é o Blankslate.
      </p>

      <Section title="Três situações">
        <Segmented label="Situação" value={kind} options={[['novo', 'Nunca usado'], ['vazio', 'Vazio por enquanto'], ['erro', 'Deu erro']]} onChange={setKind} />
        <Blankslate border>
          <Blankslate.Visual>
            <state.icon size={24} />
          </Blankslate.Visual>
          <Blankslate.Heading as="h4">{state.title}</Blankslate.Heading>
          <Blankslate.Description>{state.text}</Blankslate.Description>
          {state.action && <Blankslate.PrimaryAction href="#/primer/emptystates">{state.action}</Blankslate.PrimaryAction>}
          {state.link && <Blankslate.SecondaryAction href="#/primer/emptystates">{state.link}</Blankslate.SecondaryAction>}
        </Blankslate>
      </Section>

      <Section title="Partes">
        <Table
          head={['Parte', 'Regra']}
          rows={[
            ['Imagem', 'Opcional. Em erro, um ícone de alerta, nada brincalhão.'],
            ['Título', 'O propósito da área, ou o problema em poucas palavras.'],
            ['Texto', 'O próximo passo, sem repetir o título.'],
            ['Ação principal', 'Uma só: começar, resolver ou pedir ajuda.'],
            ['Link de apoio', 'Opcional, para aprender mais. Raro em erro.'],
          ]}
        />
      </Section>

      <Section title="Em erros">
        <Points
          items={[
            'Seja específico sem despejar detalhes internos.',
            'Código de erro só quando ajuda a diagnosticar.',
            'Não desvie a pessoa para outro lugar só para tirá-la do erro.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/ui-patterns/empty-states/' } satisfies PageDoc
