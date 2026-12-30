import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const link = (path: string, text: string) => (
  <a href={`https://ant.design/docs/spec/${path}`} target="_blank" rel="noreferrer">
    {text}
  </a>
)

function Page() {
  return (
    <>
      <p>
        Os <b>padrões de página</b> são soluções prontas para problemas que se repetem em sistemas corporativos. Usá-los dá
        previsibilidade ao time e deixa a criatividade para onde ela faz falta.
      </p>

      <Section title="Modelos">
        <Table
          head={['Página', 'Quando', 'Componentes']}
          rows={[
            [link('research-form', 'Formulário'), 'Criar, editar, configurar.', 'Form, Steps, Card'],
            [link('research-list', 'Lista'), 'Muitos itens para filtrar e agir.', 'Table, Listy, Card, Pagination'],
            [link('detail-page', 'Detalhe'), 'Ver tudo de um item e agir sobre ele.', 'Descriptions, Tabs, Timeline'],
            [link('research-result', 'Resultado'), 'Fim de um processo importante.', 'Result'],
            [link('research-exception', 'Exceção'), '403, 404, 500 e falhas.', 'Result, Empty'],
            [link('research-workbench', 'Bancada'), 'Página inicial com atalhos, pendências e indicadores.', 'Card, Statistic, Listy'],
            [link('visualization-page', 'Painel de dados'), 'Entender números e decidir.', 'Statistic e gráficos (Ant Design Charts)'],
          ]}
        />
      </Section>

      <Section title="Bancada e painéis">
        <Points
          items={[
            'De 5 a 9 módulos; mais que isso sobrecarrega.',
            'O mais usado, ou o mais importante, na primeira tela.',
            'Visões diferentes por papel, quando as tarefas diferem.',
            'Em painéis, dê o panorama e deixe filtrar até o detalhe.',
          ]}
        />
      </Section>

      <Section title="Detalhe: separar a informação">
        <Points
          items={[
            'Pouca e simples: um cartão, com linhas entre os grupos.',
            'Módulos complexos, como um documento de aprovação: um cartão para cada.',
            'Muita e variada: abas. Processo em andamento: passos.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/overview' }

export default page
