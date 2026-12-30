import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Texto é parte do design. O padrão se apoia na <b>linguagem simples</b>: a pessoa acha rápido o que precisa, entende e
        consegue usar. Escrever simples não é escrever de forma simplória.
      </p>

      <Section title="Cinco princípios">
        <Cards
          items={[
            { title: 'Experiência única', text: 'Mesmo estilo, tom e termos em todos os produtos do governo.' },
            { title: 'Eficiência', text: 'De humano para humano: claro, curto e útil.' },
            { title: 'Acessibilidade', text: 'Direto e fácil de percorrer com os olhos, também para quem tem pouca familiaridade.' },
            { title: 'Reutilização', text: 'A mesma expressão para a mesma situação.' },
            { title: 'Colaboração', text: 'Aprenda como as pessoas falam, teste e atualize.' },
          ]}
        />
      </Section>

      <Section title="Voz e tom">
        <p>
          A <b>voz</b> é a personalidade da instituição e não muda: neutra, formal, direta e sem burocracia. O <b>tom</b> se
          ajusta ao momento de quem lê.
        </p>
        <Table
          head={['Em vez de', 'Prefira']}
          rows={[
            ['"Proceda ao preenchimento do formulário."', '"Preencha o formulário."'],
            ['"Envio da documentação comprobatória."', '"Envie os comprovantes."'],
            ['"Ops! Algo deu errado."', '"Não foi possível salvar. Tente de novo."'],
          ]}
        />
      </Section>

      <Section title="Regras rápidas">
        <Points
          items={[
            'O mais importante vem primeiro.',
            'Palavras do dia a dia; evite termos técnicos e gírias.',
            'Escreva de forma inclusiva.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/padroes/writing/principios-writing' }

export default page
