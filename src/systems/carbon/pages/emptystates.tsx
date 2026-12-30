import { Button, Link } from '@carbon/react'
import { DocumentAdd, Locked, Search } from '@carbon/icons-react'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  dados: { Icon: DocumentAdd, title: 'Comece criando um projeto', body: 'Os projetos da equipe aparecem aqui.', action: 'Criar projeto' },
  busca: { Icon: Search, title: 'Nada encontrado para “orçmento”', body: 'Confira a grafia ou use menos palavras.', action: 'Limpar busca' },
  erro: { Icon: Locked, title: 'Você não tem acesso a esta área', body: 'Peça a quem administra a equipe.', action: 'Pedir acesso' },
}

function Page() {
  const [kind, setKind] = useState<keyof typeof cases>('dados')
  const { Icon, title, body, action } = cases[kind]

  return (
    <>
      <p>Estado vazio é quando não há dado para mostrar. Em vez de um buraco, a tela explica o que iria ali e qual é o próximo passo.</p>

      <Section title="Três tipos">
        <Segmented label="Situação" value={kind} options={[['dados', 'Ainda sem dados'], ['busca', 'Depois de uma ação'], ['erro', 'Erro ou permissão']]} onChange={setKind} />
        <div className="demo stack" style={{ gap: 8, alignItems: 'flex-start' }}>
          <Icon size={32} aria-hidden />
          <b>{title}</b>
          <span>{body}</span>
          <Button size="sm" kind="tertiary">{action}</Button>
          <Link href="#/carbon/emptystates">Saiba mais</Link>
        </div>
      </Section>

      <Section title="Partes">
        <Table
          head={['Parte', 'Como escrever']}
          rows={[
            ['Imagem (opcional)', 'Ligada à situação; sem espaço, use só o texto.'],
            ['Título', 'Curto e, se der, positivo: o que fazer, não o que falta.'],
            ['Corpo', 'O próximo passo e, se ajudar, o porquê.'],
            ['Ação principal (opcional)', 'Botão, link no texto ou indicação de onde clicar.'],
            ['Ação secundária (opcional)', 'Um link, como a documentação.'],
          ]}
        />
      </Section>

      <Section title="Onde e como">
        <Points
          items={[
            'No lugar onde os dados estariam: tabela, cartão, página ou painel.',
            'Alinhe o bloco à esquerda.',
            'Vários estados vazios na tela? Use botão terciário, para não haver vários principais.',
            'Mais texto não é melhor: cada linha cobra atenção.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states' }
export default page
