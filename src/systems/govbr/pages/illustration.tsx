import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Ilustração explica uma situação de um jeito mais amigável. Precisa ter a ver com o contexto, não só enfeitar.
      </p>

      <Section title="Partes">
        <Table
          head={['Parte', 'Obrigatória?', 'Papel']}
          rows={[
            ['Fundo', 'Sim', 'Formas simples e geométricas que dão destaque ao principal.'],
            ['Luz e sombra', 'Sim', 'Só camadas de preto e branco, para ser fácil de adaptar.'],
            ['Objeto (spot)', 'Sim', 'Um desenho pequeno que se entende sozinho.'],
            ['Personagem', 'Não', 'Com traços e roupas próprios.'],
            ['Cor', 'Não', 'Vinda da paleta.'],
          ]}
        />
      </Section>

      <Section title="Cor">
        <Cards
          items={[
            { title: 'Monocromática', text: 'Tons de um matiz: aparência organizada.' },
            { title: 'Análoga', text: 'Dois ou três matizes vizinhos: harmonia com profundidade.' },
            { title: 'Complementar', text: 'Opostos: muita vibração, para chamar atenção.' },
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'No máximo cinco cores principais.',
            'Personagens devem refletir a diversidade racial e cultural do Brasil.',
            'Evite a cor de elementos interativos, para nada parecer clicável.',
            'Vermelho e amarelo ficam, de preferência, para alertas.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/fundamentos-visuais/ilustracao' }

export default page
