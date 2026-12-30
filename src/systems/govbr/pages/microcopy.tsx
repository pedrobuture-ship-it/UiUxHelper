import { BrButton } from '@govbr-ds/react-components'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        <b>Microcopy</b> são os pequenos textos dos componentes: botão, rótulo, aba, mensagem de erro.
      </p>

      <Section title="Botões">
        <p>O verbo diz o que vai acontecer. No padrão, as palavras do botão começam com maiúscula.</p>
        <p>
          <strong>Quer salvar os seus dados?</strong>
        </p>
        <div className="row">
          <BrButton secondary>Cancelar</BrButton>
          <BrButton primary>Salvar Dados</BrButton>
        </div>
        <Points items={['Até duas palavras; três, se não tiver jeito.', 'Uma linha só, sem cortar o texto.', 'Evite "Sim" e "Não".']} />
      </Section>

      <Section title="Por grupo">
        <Table
          head={['Onde', 'Como escrever']}
          rows={[
            ['Rótulos de campo', 'Até três palavras; só a primeira maiúscula; mesmo uso de ":" em todos.'],
            ['Título de formulário', 'O objetivo dele, de cara.'],
            ['Tags', 'Substantivo ou adjetivo, nunca verbo.'],
            ['Mensagem de erro', 'O que houve, por quê e como resolver.'],
            ['Navegação', 'Curta, em uma linha, com iniciais maiúsculas.'],
          ]}
        />
      </Section>

      <Section title="Vale sempre">
        <Points items={['Quanto mais longa a mensagem, menos gente lê.', 'Evite siglas e abreviações.', 'Mantenha os mesmos termos entre componentes.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/padroes/writing/microcopy' }

export default page
