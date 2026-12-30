import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const region = (text: string, flex: string, key = text) => (
  <div key={key} className="ax-demo" style={{ flex, minWidth: 0, minHeight: 120 }}>
    {text}
  </div>
)

function Page() {
  const [width, setWidth] = useState(1200)
  const regions = width > 1024 ? 3 : width >= 768 ? 2 : 1

  return (
    <>
      <p>
        O leiaute se monta de fora para dentro: primeiro a moldura e a largura de cada região, depois o conteúdo. Começar
        pelo conteúdo leva a uma coluna de cartões, cada um inventando o seu contêiner.
      </p>

      <Section title="Três molduras">
        <Table
          head={['Moldura', 'Quando']}
          rows={[
            [<code>AppShell</code>, 'Aplicações com navegação (SideNav por padrão; TopNav para navegação rasa)'],
            [<code>Layout + LayoutPanel</code>, 'Ferramentas de vários painéis'],
            ['Coluna de conteúdo', 'Documentos e formulários: 640 para texto e formulário, 960 para conteúdo misto'],
          ]}
        />
      </Section>

      <Section title="Larguras sugeridas">
        <Table
          head={['Região', 'Largura']}
          rows={[
            ['Navegação lateral', '240 a 280px'],
            ['Trilho de ícones', '64 a 72px'],
            ['Painel lateral', '340 a 420px'],
            ['Trilho de filtros', '220 a 260px'],
          ]}
        />
      </Section>

      <Section title="O que muda com a largura">
        <p>Arraste para ver um exemplo de contrato: três regiões acima de 1024px, duas a partir de 768px, uma abaixo.</p>
        <Range label="Largura da tela" value={width} min={360} max={1440} step={8} unit="px" onChange={setWidth} />
        <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
          {regions > 1 && region('Navegação', '0 0 22%')}
          {region('Conteúdo', '1')}
          {regions > 2 && region('Detalhe', '0 0 28%')}
        </div>
        <p>{regions === 1 ? 'A navegação vira MobileNav; o painel, um Dialog ou BottomSheet.' : regions === 2 ? 'O painel de detalhe abre sob demanda.' : 'Cabem as três.'}</p>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Para cada região, decida: aparece, encolhe ou troca de forma. Melhor tirar uma do que espremer todas.',
            'Colunas que precisam quebrar usam Grid com columns={{minWidth, max}}; um número fixo nunca quebra.',
            'Texto, formulários e listas têm largura máxima; tabelas e gráficos ocupam a região.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/layout' }

export default page
