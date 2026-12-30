import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>Quem desenha com Carbon usa as mesmas peças e os mesmos nomes de quem programa. O caminho oficial:</p>
      <Section title="Cinco passos">
        <ol>
          <li>Conhecer o Carbon e a IBM Design Language, a expressão visual da marca.</li>
          <li>Ter acesso ao Figma. As bibliotecas de Sketch, Adobe XD e Axure não são mais mantidas.</li>
          <li>Ativar os kits do Figma; atualizações chegam sozinhas pelas bibliotecas.</li>
          <li>Ler o uso de cada componente e os padrões.</li>
          <li>Ver os fundamentos: cor, tipografia, grade e espaçamento.</li>
        </ol>
      </Section>
      <Section title="Kits principais">
        <Table
          head={['Kit', 'Conteúdo']}
          rows={[
            ['(v11) Carbon Design System', 'Componentes, elementos e wireframes.'],
            ['(v11) Carbon Type Sets', 'Estilos de texto.'],
            ['IBM Color Library', 'A paleta.'],
            ['IBM UI Icon Library', 'Os ícones.'],
            ['IBM Pictogram Library', 'Os pictogramas.'],
            ['IBM Accessibility Design Kit', 'Anotações de acessibilidade.'],
          ]}
        />
        <p>Parte dos kits é só para quem trabalha na IBM; os links públicos da tabela oficial são de pré-visualização.</p>
      </Section>
      <Section title="Antes de entregar">
        <Points items={['Os nomes das camadas batem com os dos componentes?', 'Há os estados de erro, vazio e carregando?', 'A tela foi conferida nos pontos de quebra?']} />
      </Section>
      <Section title="Na IBM e fora dela">
        <Cards
          items={[
            { title: 'Pode usar', text: 'Código e orientação são abertos, sob licença Apache 2.0.' },
            { title: 'Não é sua marca', text: 'O logotipo e a identidade da IBM são da IBM. Troque-os pelos seus.' },
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/getting-started/designing/overview' }
export default page
