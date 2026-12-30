import * as octicons from '@primer/octicons-react'
import { IconButton, TextInput } from '@primer/react'
import { useState, type ComponentType } from 'react'
import { Copy, Points, Section, Segmented, Snippet } from '../../page'
import type { PageDoc } from '../../types'

// Marcas do GitHub ficam de fora: este site não é do GitHub.
const brand = /Logo|MarkGithub|Copilot|Octoface|Hubot|Mona|Sponsor|Dependabot/i
const all = Object.entries(octicons)
  .filter(([name]) => name.endsWith('Icon') && !brand.test(name))
  .sort(([a], [b]) => a.localeCompare(b)) as [string, ComponentType<{ size?: number }>][]

const limit = 96

function Page() {
  const [query, setQuery] = useState('')
  const [size, setSize] = useState<'16' | '24'>('16')
  const found = all.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <>
      <p>
        Os ícones do Primer são os <b>Octicons</b>, em SVG, com desenhos pensados para 16 e 24 pixels. Em React, vêm do
        pacote <code>@primer/octicons-react</code> e herdam a cor do texto.
      </p>

      <Section title="Procurar">
        <p>
          Os nomes são em inglês. Clique para copiar o import. Logotipos e mascotes do GitHub não aparecem aqui.
        </p>
        <div className="row">
          <TextInput aria-label="Buscar ícone" placeholder="arrow, git, check…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <Segmented label="Tamanho" value={size} options={[['16', '16px'], ['24', '24px']]} onChange={setSize} />
        <div className="colors icons">
          {found.slice(0, limit).map(([name, Icon]) => (
            <Copy key={name} text={`import { ${name} } from '@primer/octicons-react'`} className="">
              <Icon size={Number(size)} />
              <small>{name.replace(/Icon$/, '')}</small>
            </Copy>
          ))}
        </div>
        <p role="status">{found.length > limit ? `Mostrando ${limit} de ${found.length}. Refine a busca.` : `${found.length} ícones.`}</p>
      </Section>

      <Section title="Acessibilidade">
        <p>Por padrão um ícone é enfeite e fica escondido dos leitores de tela. Quando ele é o único conteúdo de um botão, o botão precisa de nome:</p>
        <div className="row">
          <IconButton icon={octicons.PlusIcon} aria-label="Adicionar" />
        </div>
        <Snippet code={'<IconButton icon={PlusIcon} aria-label="Adicionar" />\n\n// ícone que informa algo, sozinho\n<AlertIcon aria-label="Atenção" />'} />
        <Points items={['Não dê foco ao ícone, e sim ao botão ou link em volta.', 'Ícone com texto ao lado não precisa de nome.']} />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/foundations/icons/' } satisfies PageDoc
