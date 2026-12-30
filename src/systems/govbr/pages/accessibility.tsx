import { BrButton, BrInput } from '@govbr-ds/react-components'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Num serviço público, quem não consegue usar fica sem o serviço. No Brasil, a acessibilidade é exigida pela Lei
        13.146/2015; o padrão trabalha com o <b>WCAG 2.1 nível AA</b> como mínimo e segue o e-MAG.
      </p>

      <Section title="Quatro pilares">
        <Cards
          items={[
            { title: 'Perceptível', text: 'Texto alternativo para o que não é texto; nada que dependa de um único sentido.' },
            { title: 'Operável', text: 'Tudo funciona pelo teclado, com tempo suficiente.' },
            { title: 'Compreensível', text: 'Linguagem legível e comportamento previsível.' },
            { title: 'Robusto', text: 'Funciona com navegadores e tecnologias assistivas diferentes.' },
          ]}
        />
      </Section>

      <Section title="Contraste mínimo">
        <Table
          head={['O quê', 'AA', 'AAA']}
          rows={[
            ['Texto normal', '4,5:1', '7:1'],
            ['Texto grande (24px, ou 19px em negrito)', '3:1', '4,5:1'],
            ['Ícones, bordas e partes de controles', '3:1', '—'],
          ]}
        />
      </Section>

      <Section title="Foco visível">
        <p>
          O foco é um contorno <b>tracejado dourado</b> de 4px, afastado 4px do elemento. Aperte <kbd>Tab</kbd> a partir do
          campo abaixo.
        </p>
        <div className="row" style={{ maxWidth: 360 }}>
          <BrInput label="Nome" placeholder="Clique e use o Tab" />
          <BrButton primary>Enviar</BrButton>
        </div>
      </Section>

      <Section title="Antes de publicar">
        <Points
          items={[
            'Percorra o fluxo inteiro só com o teclado.',
            'Teste com um leitor de tela; avaliador automático não pega tudo.',
            'Aumente o zoom para 200% e veja se nada some.',
            'Ícone sem texto precisa de rótulo (aria-label).',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.gov.br/ds/acessibilidade' }

export default page
