import { BrButton } from '@govbr-ds/react-components'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Estado vazio é quando não há o que mostrar: primeiro acesso, dados apagados ou indisponíveis. Vale projetar desde o
        começo, não como remendo.
      </p>

      <Section title="Exemplo">
        <div style={{ textAlign: 'center', padding: 24, border: '1px dashed var(--colorNeutralStroke1)', borderRadius: 8, maxWidth: 380 }}>
          <i className="fas fa-folder-open" style={{ fontSize: 40 }} aria-hidden="true" />
          <p>
            <strong>Acompanhe aqui os seus pedidos</strong>
          </p>
          <p>Assim que você fizer o primeiro, ele aparece nesta lista.</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <BrButton secondary>Fazer um pedido</BrButton>
          </div>
        </div>
      </Section>

      <Section title="Partes">
        <Table
          head={['Parte', 'Obrigatória?', 'Como fazer']}
          rows={[
            ['Imagem', 'Não', 'Foto ou ilustração que tenha a ver com a situação.'],
            ['Título', 'Sim', 'Curto e positivo.'],
            ['Texto', 'Sim', 'O que houve e o que fazer.'],
            ['Ação', 'Não', 'Botão secundário; a de menor prioridade vira link.'],
          ]}
        />
      </Section>

      <Section title="Para que serve">
        <Cards
          items={[
            { title: 'Orientar', text: 'Explicar a ausência inesperada de dados.' },
            { title: 'Resolver', text: 'Dizer como sair dessa situação.' },
            { title: 'Acolher', text: 'Deixar a tela mais humana e ensinar o uso.' },
          ]}
        />
        <Points items={['Em vez de "você não tem dados", diga o que fazer para ter.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/padroes/design/emptystates' }

export default page
