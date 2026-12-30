import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O Ant Design nasceu para produtos corporativos e se apoia em <b>quatro valores</b>, usados como critério para julgar
        uma decisão de desenho antes de qualquer regra de componente.
      </p>

      <Section title="Os quatro valores">
        <Cards
          items={[
            { title: 'Natural', text: 'Atenção é escassa: a interface deve seguir o jeito como as pessoas já percebem e agem.' },
            { title: 'Certeza', text: 'Poucas regras, componentes repetíveis e comportamento previsível, para quem desenha e para quem usa.' },
            { title: 'Significado', text: 'Cada tela serve a um trabalho real da pessoa, com objetivo claro e retorno imediato.' },
            { title: 'Crescimento', text: 'O produto evolui junto com quem usa, e ajuda a descobrir o que ele sabe fazer.' },
          ]}
        />
      </Section>

      <Section title="Natural, na prática">
        <Points
          items={[
            'Na percepção: cores, ícones, layout e ilustração que se entendem sem manual.',
            'No comportamento: funções organizadas pelo contexto da tarefa, cortando passos desnecessários.',
          ]}
        />
      </Section>

      <Section title="Certeza, na prática">
        <Points
          items={[
            <><b>Contenção:</b> não decidir antes de entender, e expressar o essencial com o mínimo de elementos.</>,
            <><b>Objetos:</b> transformar regras em coisas reaproveitáveis, como a conversão de cores ou a escala de espaços.</>,
            <><b>Módulos:</b> encapsular o complexo ou repetido, para gastar criatividade onde ela importa.</>,
            <><b>Para o usuário:</b> a mesma aparência e o mesmo comportamento entre telas, produtos e dispositivos.</>,
          ]}
        />
      </Section>

      <Section title="Significado e crescimento">
        <Points
          items={[
            'Quebrar o objetivo em passos e responder a cada ação.',
            'Dosar o desafio: nem tão simples que entedie, nem tão complexo que trave.',
            'Ligar cada função a uma necessidade, e tratar pessoa e sistema como um conjunto que amadurece.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/values' }

export default page
