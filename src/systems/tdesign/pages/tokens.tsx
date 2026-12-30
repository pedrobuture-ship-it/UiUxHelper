import { useState } from 'react'
import { Cards, Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { resolve, themes } from '../tokens'

const code = `.cartao {
  padding: var(--td-comp-paddingTB-l) var(--td-comp-paddingLR-l);
  border: 1px solid var(--td-component-stroke);
  border-radius: var(--td-radius-medium);
  background: var(--td-bg-color-container);
  color: var(--td-text-color-primary);
  font: var(--td-font-body-medium);
}`

const theme = `// liga o tema escuro na página toda
document.documentElement.setAttribute('theme-mode', 'dark')

// volta ao claro
document.documentElement.removeAttribute('theme-mode')`

const brand = `:root {
  --td-brand-color: var(--td-success-color-7);
  --td-radius-default: 6px;
}`

const groups = {
  Cor: ['--td-brand-color', '--td-bg-color-page', '--td-bg-color-container', '--td-text-color-primary', '--td-component-stroke'],
  Texto: ['--td-font-size-body-medium', '--td-line-height-body-medium', '--td-font-size-title-large'],
  Canto: ['--td-radius-small', '--td-radius-default', '--td-radius-medium'],
  Tamanho: ['--td-comp-size-m', '--td-comp-paddingLR-l', '--td-comp-margin-l'],
  Sombra: ['--td-shadow-1', '--td-shadow-2', '--td-shadow-3'],
}
type Group = keyof typeof groups

function Page({ dark }: { dark: boolean }) {
  const [group, setGroup] = useState<Group>('Cor')
  const tokens = themes(dark)

  return (
    <>
      <p>
        <b>Design token</b> é o nome de uma decisão de design. No TDesign são variáveis CSS que começam com{' '}
        <code>--td-</code> e chegam junto com o pacote: não é preciso um provedor de tema em JavaScript.
      </p>

      <Section title="Usar no seu CSS">
        <Snippet code={code} />
      </Section>

      <Section title="Três camadas">
        <Cards
          items={[
            { title: 'Paleta', text: 'As escalas numeradas, como --td-brand-color-1 a -10 e --td-gray-color-1 a -14.' },
            { title: 'Semântica', text: 'Para que serve: --td-brand-color, --td-text-color-primary, --td-bg-color-container. Prefira estas.' },
            { title: 'Componente', text: 'Medidas usadas pelos controles: --td-comp-size-m, --td-comp-paddingLR-l.' },
          ]}
        />
      </Section>

      <Section title="Valores no tema atual">
        <Segmented label="Família" value={group} options={Object.keys(groups) as Group[]} onChange={setGroup} />
        <Table
          head={['Token', 'Vale aqui']}
          rows={groups[group].map((name) => [<code>{name}</code>, resolve(tokens, name)])}
        />
      </Section>

      <Section title="Claro e escuro">
        <p>
          O mesmo CSS traz os dois. A documentação mostra o atributo <code>theme-mode</code> no <code>html</code> (ou a classe{' '}
          <code>dark</code>).
        </p>
        <Snippet code={theme} />
      </Section>

      <Section title="Personalizar">
        <p>Declare de novo a variável depois do CSS do pacote. O site oficial também tem um gerador de temas.</p>
        <Snippet code={brand} />
        <Points
          items={[
            'Ao trocar a cor da marca, confira o contraste nos dois temas.',
            'Aqui o site prende os tokens ao quadro (a classe tdf), para não vazar para as outras pastas.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/custom-theme' }

export default page
