import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const zones = {
  header: ['Cabeçalho (obrigatório)', 'A marca do produto e as ações globais. Pode levar a navegação de topo; se houver barra lateral, fica com a busca e o que vale para o app todo.'],
  side: ['Navegação lateral (opcional)', 'As áreas principais de trabalho, como início, arquivos e painéis. Tem regras próprias para mostrar e recolher rótulos.'],
  content: ['Área de conteúdo (obrigatória)', 'Espaço modular, com leiaute livre. É o único contêiner do quadro com uma sombra leve, para se separar da navegação.'],
} as const
type Zone = keyof typeof zones

function Page() {
  const [zone, setZone] = useState<Zone>('content')
  const block = (id: Zone, extra: object) => (
    <button
      type="button"
      aria-pressed={zone === id}
      onClick={() => setZone(id)}
      style={{ font: 'inherit', color: 'inherit', padding: 10, borderRadius: 8, cursor: 'pointer', background: 'var(--colorNeutralBackground2)', border: zone === id ? '2px solid var(--colorBrandBackground)' : '2px solid var(--colorNeutralStroke2)', ...extra }}
    >
      {zones[id][0].split(' (')[0]}
    </button>
  )

  return (
    <>
      <p>
        O <b>quadro do aplicativo</b> (app frame) dá aos produtos a mesma cara e a mesma navegação, e se adapta ao que cada um precisa. A orientação publicada
        cuida principalmente das telas de navegar por conteúdo; as de edição ainda estão sendo definidas.
      </p>

      <Section title="Anatomia">
        <p>Clique numa região.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gridTemplateRows: '46px 160px', gap: 6 }}>
          {block('header', { gridColumn: '1 / 3' })}
          {block('side', {})}
          {block('content', {})}
        </div>
        <p role="status">
          <b>{zones[zone][0]}.</b> {zones[zone][1]}
        </p>
      </Section>

      <Section title="Três zonas de ação">
        <Cards
          items={[
            { title: 'Navegação', text: 'Os itens principais, previsíveis de um produto para outro.' },
            { title: 'Ações globais', text: 'O que muda a visão da tela ou traz recursos extras, como zoom ou um assistente.' },
            { title: 'Ações de contexto', text: 'O que só aparece em função do conteúdo, como a barra de ações de uma seleção.' },
          ]}
        />
      </Section>

      <Section title="Contêineres, do mais ao menos marcado">
        <Table
          head={['Estilo', 'Quando']}
          rows={[
            ['Fundo diferente', 'O padrão para separar conceitos.'],
            ['Com sombra (enfatizado)', 'Para o conteúdo principal, com parcimônia: um grupo por página.'],
            ['Com borda', 'Alternativa ao fundo, sem preenchimento.'],
            ['Só espaço', 'O mais discreto: a distância já separa.'],
          ]}
        />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Um contêiner deve deixar claro o que agrupa. Cartão representa um único objeto.',
            'Contêiner clicável por inteiro ganha uma sombra um pouco maior ao passar o mouse.',
            'Deixe o leiaute funcionar a partir de 320 px de largura.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/app-frame/overview' }

export default page
