import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O TDesign nasceu na <b>Tencent</b> para que times que faziam bibliotecas parecidas passassem a construir uma só,
        aberta. Quatro valores orientam o desenho: incluir, variar, evoluir e conectar.
      </p>

      <Section title="Os quatro valores">
        <Cards
          items={[
            { title: 'Inclusão (包容)', text: 'Pensar primeiro nas pessoas, para que todo tipo de público se beneficie. O sistema convive com estilos diferentes e deixa espaço para personalizar.' },
            { title: 'Diversidade (多元)', text: 'Continuar recebendo ideias novas. O sistema atende os negócios da Tencent e volta a aprender com o uso que eles fazem dele.' },
            { title: 'Evolução (进化)', text: 'Acompanhar as mudanças de técnica, de experiência e de estilo sem perder o núcleo, e sem quebrar a continuidade a cada melhoria.' },
            { title: 'Conexão (连接)', text: 'Ser aberto e ligar os produtos, times e ferramentas do ecossistema da Tencent.' },
          ]}
        />
      </Section>

      <Section title="Como isso aparece nesta pasta">
        <Points
          items={[
            'Quase todo valor visual é um token: trocar a cor da marca ou o raio não exige reescrever componentes.',
            'Há tema claro e escuro, ambos no mesmo CSS.',
            'A mesma linguagem tem bibliotecas para Vue, React, mini programas, Flutter e uni-app.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/values' }

export default page
