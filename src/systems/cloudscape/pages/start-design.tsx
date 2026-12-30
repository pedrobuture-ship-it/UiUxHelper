import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Para desenhar com o Cloudscape há uma <b>biblioteca para Figma</b> com os componentes, variantes e variáveis, além das
        orientações de fundamentos, componentes e padrões.
      </p>

      <Section title="Por onde começar">
        <Cards
          items={[
            { title: '1. Fundamentos', text: 'Tipografia (Open Sans), ícones e cores.' },
            { title: '2. Componentes', text: 'Cada um com orientação de uso, escrita e acessibilidade.' },
            { title: '3. Padrões', text: 'Como juntar componentes em fluxos conhecidos.' },
            { title: '4. Demonstrações', text: 'Páginas prontas para usar de referência.' },
          ]}
        />
      </Section>

      <Section title="Biblioteca do Figma">
        <Points
          items={[
            'Pode ser publicada como biblioteca do time ou usada como cartela para copiar.',
            'Traz estilos e variáveis de cor, texto e camadas, com claro e escuro e as densidades.',
            'O download está na página oficial de recursos de design; aqui não há cópia dos arquivos.',
          ]}
        />
      </Section>

      <Section title="Perguntas antes do desenho">
        <Table
          head={['Pergunta', 'Onde olhar']}
          rows={[
            ['A tela é de trabalho ou de apresentação?', 'App layout ou Content layout.'],
            ['Quanta informação precisa caber?', 'Densidade e Ver coleções.'],
            ['Como a pessoa chega e volta?', 'Navegação.'],
            ['O que acontece sem dados ou com erro?', 'Telas vazias e Erros.'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/get-started/for-designers/start-designing/' }

export default page
