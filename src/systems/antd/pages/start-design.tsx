import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O ponto de partida é a página de recursos do Ant Design, que junta bibliotecas para ferramentas de desenho,
        modelos e produtos irmãos. Vários são de terceiros: confira a licença e o preço de cada um.
      </p>

      <Section title="Caminho sugerido">
        <Points
          items={[
            'Leia os valores e os princípios: eles decidem mais que o catálogo.',
            'Parta de um modelo de página (formulário, lista, detalhe, resultado) antes de desenhar do zero.',
            'Use os tokens para a marca do seu produto; não redesenhe componentes.',
          ]}
        />
      </Section>

      <Section title="Recursos oficiais">
        <Table
          head={['Recurso', 'Para quê']}
          rows={[
            [<a href="https://github.com/ant-design/ant-design/releases/download/5.13.3/AntDesign5.0_UI.KIT_202401.sketch" target="_blank" rel="noreferrer">UI Kit para Sketch</a>, 'Componentes da geração 5.'],
            [<a href="https://pro.ant.design/" target="_blank" rel="noreferrer">Ant Design Pro</a>, 'Modelos de páginas completas.'],
            [<a href="https://ant.design/docs/resources" target="_blank" rel="noreferrer">Página de recursos</a>, 'Lista atual de kits, inclusive os de Figma da comunidade.'],
          ]}
        />
      </Section>

      <Section title="Família">
        <Cards
          items={[
            { title: 'Ant Design Charts', text: 'Gráficos. É outra biblioteca, fora desta pasta.' },
            { title: 'Ant Design X', text: 'Componentes para interfaces de conversa com IA. Também à parte.' },
            { title: 'Ant Design Mobile', text: 'A versão para celular, com componentes próprios.' },
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/resources' }

export default page
