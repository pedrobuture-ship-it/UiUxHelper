import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O Cloudscape é um sistema de design <b>de código aberto para aplicações de nuvem</b>. Nasceu na Amazon Web Services em
        2016 e hoje serve a quem constrói consoles e ferramentas de trabalho, da AWS ou não.
      </p>

      <Section title="Fundamentos que orientam">
        <Cards
          items={[
            { title: 'Acessibilidade', text: 'Componentes com marcação semântica e atributos ARIA, e orientações por componente.' },
            { title: 'Responsividade', text: 'O leiaute reage à largura disponível, sem tirar função nas telas pequenas.' },
            { title: 'Composição', text: 'Segue o desenho atômico: peças pequenas formam componentes e padrões maiores.' },
            { title: 'Adaptação', text: 'Claro e escuro, duas densidades e temas para cor, fonte e cantos.' },
          ]}
        />
      </Section>

      <Section title="O que o sistema entrega">
        <Table
          head={['Camada', 'Conteúdo']}
          rows={[
            ['Fundamentos', 'Cor, tipografia, espaço, leiaute, ícones, movimento e tokens.'],
            ['Componentes', 'Peças em React, testadas visual e funcionalmente.'],
            ['Padrões', 'Como montar fluxos comuns: criar, ver, editar, excluir, filtrar, avisar.'],
            ['Recursos de design', 'Biblioteca para Figma e demonstrações prontas.'],
          ]}
        />
      </Section>

      <Section title="Nesta vitrine">
        <Points
          items={[
            'Os componentes vêm dos pacotes publicados no npm, sob licença Apache 2.0.',
            'Os textos são resumos em português; o link no rodapé leva à página oficial.',
            'Os gráficos novos, baseados no Highcharts (licença comercial), ficaram de fora.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/' }

export default page
