import { Button } from '@primer/react'
import { useEffect, useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const queries = [
  ['Tema escuro', '(prefers-color-scheme: dark)'],
  ['Mais contraste', '(prefers-contrast: more)'],
  ['Menos movimento', '(prefers-reduced-motion: reduce)'],
  ['Cores forçadas', '(forced-colors: active)'],
  ['Cores invertidas', '(inverted-colors: inverted)'],
  ['Consegue passar o mouse', '(hover: hover)'],
]

function Preferences() {
  const read = () => queries.map(([, q]) => matchMedia(q).matches)
  const [active, setActive] = useState(read)
  useEffect(() => {
    const lists = queries.map(([, q]) => matchMedia(q))
    const update = () => setActive(read())
    lists.forEach((l) => l.addEventListener('change', update))
    return () => lists.forEach((l) => l.removeEventListener('change', update))
  }, [])
  return <Table head={['Preferência neste aparelho', 'Consulta CSS', 'Ligada']} rows={queries.map(([name, q], i) => [name, <code>{q}</code>, active[i] ? 'sim' : 'não'])} />
}

function Page() {
  const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium')

  return (
    <>
      <p>
        Responsivo não é só caber na tela: é se adaptar ao <b>aparelho</b> e às <b>preferências</b> de quem usa. É
        requisito de acessibilidade.
      </p>

      <Section title="Tamanho mínimo">
        <p>
          Nada pode sumir até <b>320px de largura</b> e <b>256px de altura</b>, o que equivale a 400% de zoom numa tela
          de 1280px.
        </p>
      </Section>

      <Section title="Alvo de toque">
        <Segmented label="Tamanho do botão" value={size} options={[['small', 'Pequeno (28px)'], ['medium', 'Médio (32px)'], ['large', 'Grande (40px)']]} onChange={setSize} />
        <div className="row">
          <Button size={size}>Comentar</Button>
        </div>
        <Points
          items={[
            'O mínimo do nível AA é 24px; o nível AAA pede 44px.',
            'No celular, prefira o botão grande a esticar a área de toque de um menor.',
            'Não confie em consultas de ponteiro fino ou grosso: muito aparelho tem os dois.',
            'Sem mouse não há hover: o que está numa dica precisa existir de outro jeito.',
          ]}
        />
      </Section>

      <Section title="Preferências do sistema">
        <Preferences />
        <p>Respeite também o tamanho de fonte do navegador: use os tokens em rem.</p>
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/foundations/responsive/' } satisfies PageDoc
