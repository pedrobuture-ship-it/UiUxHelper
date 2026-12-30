import { Breadcrumb, Breadcrumbs, Tab, TabList, TabPanel, Tabs } from '@react-spectrum/s2'
import { useState } from 'react'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

const path = ['Arquivos', 'Campanha de inverno', 'Fotos']

function Trail() {
  const [depth, setDepth] = useState(path.length)
  return (
    <Live className="sp-col">
      <div style={{ width: 'min(440px, 100%)' }}>
        <Breadcrumbs onAction={(key) => setDepth(path.indexOf(String(key)) + 1)}>
        {path.slice(0, depth).map((p) => (
          <Breadcrumb key={p} id={p}>
            {p}
          </Breadcrumb>
        ))}
        </Breadcrumbs>
      </div>
      {depth < path.length && (
        <p>
          <button type="button" onClick={() => setDepth(path.length)}>
            Voltar para Fotos
          </button>
        </p>
      )}
    </Live>
  )
}

function Page() {
  return (
    <>
      <p>
        O Spectrum 2 chama de <b>app frame</b> a moldura de navegação comum aos produtos: um cabeçalho, uma navegação lateral opcional e a área de conteúdo. A moldura é previsível; o conteúdo é livre.
      </p>

      <Section title="Três zonas">
        <Cards
          items={[
            { title: 'Navegação', text: 'Cabeçalho e lateral levam às partes principais; abas e outras peças cuidam do segundo nível, no conteúdo.' },
            { title: 'Ações globais', text: 'Visualização, zoom, assistente: valem para a tela toda.' },
            { title: 'Ações do contexto', text: 'Aparecem quando há algo selecionado, como a barra de ações.' },
          ]}
        />
      </Section>

      <Section title="Cabeçalho e lateral">
        <Table
          head={['Parte', 'Papel']}
          rows={[
            ['Cabeçalho (obrigatório)', 'Marca do produto, busca no centro e ações da conta. Com lateral, não repete a navegação.'],
            ['Lateral (opcional)', 'Sempre junto do cabeçalho. Guarda as áreas de trabalho, não categorias de marketing.'],
            ['Recolher a lateral', 'Um único controle, com nome que muda: mostrar ou ocultar os rótulos. A preferência é lembrada.'],
          ]}
        />
      </Section>

      <Section title="Onde estou">
        <p>Clique num nível acima.</p>
        <Trail />
      </Section>

      <Section title="Dentro da página">
        <Live className="sp-col">
          <Tabs aria-label="Projeto">
            <TabList>
              <Tab id="resumo">Resumo</Tab>
              <Tab id="arquivos">Arquivos</Tab>
              <Tab id="equipe">Equipe</Tab>
            </TabList>
            <TabPanel id="resumo">Entrega prevista para sexta.</TabPanel>
            <TabPanel id="arquivos">24 fotos e 2 vídeos.</TabPanel>
            <TabPanel id="equipe">5 pessoas.</TabPanel>
          </Tabs>
        </Live>
      </Section>

      <Section title="Palavras">
        <Points
          items={[
            'Rótulos curtos, só com a primeira letra maiúscula.',
            'Diga “Mostrar” e “Ocultar”, em vez de minimizar.',
            'Nomes internos como “trilho” ou “área de conteúdo” não vão para a tela.',
            'Fale do que há para fazer, não de onde fica (“à esquerda”).',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/app-frame/overview' }

export default page
