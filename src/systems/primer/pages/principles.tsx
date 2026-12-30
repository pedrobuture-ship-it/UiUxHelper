import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Primer é o sistema de design que o GitHub faz para o próprio GitHub. A ideia é dar uma linguagem comum para
        experiências <b>coesas, acessíveis e responsivas</b>, usadas por gente muito diferente, em aparelhos e conexões
        que não dá para prever.
      </p>

      <Section title="Três apoios">
        <Cards
          items={[
            { title: 'Coesão', text: 'Padrões conhecidos deixam a pessoa focar na tarefa, sem reaprender cada tela.' },
            { title: 'Inclusão', text: 'Acessibilidade entra desde o começo: encaixar depois costuma sair torto.' },
            { title: 'Eficiência', text: 'É uma ferramenta de trabalho: rápida, compacta e sem interromper o fluxo.' },
          ]}
        />
      </Section>

      <Section title="Atitudes que se repetem">
        <Points
          items={[
            'Cada coisa acrescentada dilui as outras: prefira focar a empilhar recursos.',
            'Praticidade vale mais que pureza.',
            'Fale como gente; as palavras fazem parte da interface.',
            'Não bloqueie quem está trabalhando quando der para continuar em segundo plano.',
            'Projete para a falha, e não só para o caminho feliz.',
            'Responsivo não é encolher o desktop até virar celular, nem o contrário.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/' } satisfies PageDoc
