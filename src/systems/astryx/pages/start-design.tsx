import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Para quem desenha, o caminho começa pela moldura da tela e pelo tema, e só depois chega aos componentes. A equipe
        publica uma biblioteca para Figma, que descreve como um experimento mantido de forma automatizada a partir do
        código.
      </p>

      <Section title="Ordem sugerida">
        <Cards
          items={[
            { title: '1. Escolha um tema', text: 'Sete prontos; sem preferência, comece pelo Neutral. Decidir cedo evita redesenhar telas.' },
            { title: '2. Monte a moldura', text: 'Quais regiões a tela tem, a largura de cada uma e onde fica a navegação.' },
            { title: '3. Organize o conteúdo', text: 'Um destaque e uma ação principal por região; o contêiner mais fraco que ainda agrupa.' },
            { title: '4. Ajuste o espaço', text: 'Espaços curtos unem, largos separam; um tamanho de controle por linha.' },
            { title: '5. Adapte à largura', text: 'Escreva o que cada região faz quando a tela estreita.' },
          ]}
        />
      </Section>

      <Section title="Modelos de página">
        <p>
          A CLI e o site oficial trazem modelos prontos de página para partir de um exemplo parecido em vez de uma tela em
          branco.
        </p>
      </Section>

      <Section title="Cuidado com a marca">
        <Points
          items={[
            'O código é MIT, mas o nome e o logotipo do Astryx e da Meta seguem a política de marcas da Meta: não use o logotipo nem sugira parceria ou endosso.',
          ]}
        />
      </Section>

      <p>
        <a href="https://www.figma.com/community/file/1659998707120781098" target="_blank" rel="noreferrer">
          Biblioteca no Figma ↗
        </a>{' '}
        ·{' '}
        <a href="https://astryx.atmeta.com/templates" target="_blank" rel="noreferrer">
          Modelos de página ↗
        </a>
      </p>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/layout' }

export default page
