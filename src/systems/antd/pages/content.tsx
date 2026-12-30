import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        A escrita é parte do desenho. O tom é <b>claro, preciso, breve, amigável e positivo</b>, sempre do ponto de vista de
        quem usa.
      </p>

      <Section title="Cinco cuidados">
        <Cards
          items={[
            { title: 'Ponto de vista', text: 'Diga o que a pessoa pode fazer, não o que o sistema fez por ela.' },
            { title: 'Consistência', text: 'A mesma coisa com o mesmo nome em menus, títulos e botões.' },
            { title: 'Destaque', text: 'O mais importante vem primeiro. Dado sensível pode ficar oculto até o clique.' },
            { title: 'Precisão', text: 'Grafia correta, termos do ofício, datas e horas sem ambiguidade.' },
            { title: 'Brevidade', text: 'Corte palavras inúteis e o que a pessoa já sabe.' },
          ]}
        />
      </Section>

      <Section title="Antes e depois">
        <Table
          head={['Em vez de', 'Escreva', 'Por quê']}
          rows={[
            ['Você digitou a senha errada!', 'Senha incorreta. Confira e tente de novo.', 'Sem culpa; com saída.'],
            ['O sistema permite exportar relatórios.', 'Exporte seus relatórios.', 'Fala do que a pessoa faz.'],
            ['Clique aqui.', 'Ver a fatura de março', 'O link diz aonde leva.'],
            ['Meu perfil e suas preferências', 'Perfil e preferências', 'Não misture primeira e segunda pessoa.'],
            ['Nunca apague isto!', 'Apagar remove o histórico.', 'Sem absolutos: explique o efeito.'],
          ]}
        />
      </Section>

      <Section title="Forma">
        <Points
          items={[
            'Maiúscula só no começo da frase em títulos, rótulos, menus e botões.',
            'Números em algarismos: leem-se mais rápido.',
            'Sem ponto final em rótulo, título, dica de campo, tooltip e célula de tabela; com ponto quando há várias frases.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/copywriting' }

export default page
