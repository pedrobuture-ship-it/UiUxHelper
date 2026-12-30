import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Mostre primeiro o que é mais importante, mais usado e relacionado. E desenhe os <b>extremos</b>: texto longo demais e
        nenhum dado.
      </p>

      <Section title="Qual componente">
        <Table
          head={['Componente', 'Bom para', 'Cuidado']}
          rows={[
            ['Table', 'Muitos campos por item, comparação e ordenação.', 'Situação, hora e ações sem quebrar em várias linhas; célula vazia com traço.'],
            ['Card', 'Blocos leves de informação, em grade.', 'Espaçamento interno; corte textos longos.'],
            ['Collapse', 'Esconder o secundário.', 'No modo sanfona, só um aberto.'],
            ['Tree', 'Hierarquias: pastas, organograma, regiões.', 'Muitos níveis abertos confundem.'],
            ['Timeline', 'Fatos na ordem do tempo.', 'Deixe clara a direção.'],
            ['Carousel', 'Destaques em sequência.', 'De três a cinco, com indicação de quantos há.'],
          ]}
        />
      </Section>

      <Section title="Três formas de listar">
        <Cards
          items={[
            { title: 'Tabela', text: 'Para navegar e comparar dados sem abrir cada item.' },
            { title: 'Lista', text: 'Resumo vertical, bom em espaços estreitos como painéis e popups.' },
            { title: 'Grade de cartões', text: 'Sem ordem de leitura: cada item com a mesma chance de ser visto.' },
          ]}
        />
      </Section>

      <Section title="Do resumo ao detalhe">
        <Points
          items={[
            'Expandir na própria lista, se o detalhe cabe em menos de uma tela.',
            'Drawer, se passa de uma tela mas a lista deve continuar ali.',
            'Página própria, se precisa de endereço para compartilhar ou é uma tarefa imersiva.',
            'Duas colunas, para alternar entre muitos itens depressa.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/data-display' }

export default page
