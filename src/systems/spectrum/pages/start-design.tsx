import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O Spectrum Hub reúne fundamentos, guias, componentes e suporte num só lugar. A primeira versão do site é de setembro de 2026, e a própria Adobe avisa que
        ainda há partes por chegar, como a documentação de celular e os padrões.
      </p>

      <Section title="Por onde começar">
        <Cards
          items={[
            { title: '1. Princípios', text: 'Racional, humano, focado e colaborativo: o critério para decidir.' },
            { title: '2. Fundamentos', text: 'Cor, tipografia, espaçamento, cantos, sombras, ícones e movimento, nas páginas ao lado.' },
            { title: '3. Componentes', text: 'Veja o que já existe, com “Quando usar”, antes de desenhar algo novo.' },
            { title: '4. Conteúdo', text: 'Voz e tom, regras de escrita e linguagem inclusiva fazem parte do desenho.' },
          ]}
        />
      </Section>

      <Section title="Ao desenhar uma tela">
        <Table
          head={['Pergunta', 'Onde está a resposta']}
          rows={[
            ['O que a pessoa precisa ver primeiro?', 'Hierarquia da atenção'],
            ['Onde vai a navegação?', 'Leiaute e Navegação'],
            ['Que fundo usar em cada região?', 'Elevação e camadas'],
            ['Quanto espaço entre as coisas?', 'Espaçamento'],
            ['Como escrever o botão e o erro?', 'Regras de escrita e Mensagens de erro'],
          ]}
        />
      </Section>

      <Section title="Combine com quem desenvolve">
        <Points
          items={[
            'Fale pelo nome do token e do componente, não por valores soltos.',
            'Desenhe os dois temas e o texto mais longo (traduções) desde o começo.',
            'Os produtos da Adobe usam a fonte Adobe Clean, que não é livre. Fora da Adobe, escolha outra: este site usa a Source Sans 3.',
            'Os logotipos e a marca Adobe não fazem parte da licença da biblioteca.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/getting-started/introduction' }

export default page
