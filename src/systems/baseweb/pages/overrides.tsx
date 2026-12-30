import { Button } from 'baseui/button'
import { useState } from 'react'
import { Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const cases = {
  style: {
    label: 'Estilo',
    text: 'Junta CSS ao da peça. A função recebe o tema em $theme.',
    code: `<Button
  overrides={{
    BaseButton: {
      style: ({ $theme }) => ({
        outlineStyle: 'dashed',
        outlineWidth: '2px',
        outlineOffset: '3px',
        outlineColor: $theme.colors.contentWarning,
      }),
    },
  }}
>
  Pagar
</Button>`,
  },
  props: {
    label: 'Props',
    text: 'Passa atributos para a peça, como um data-testid ou um title.',
    code: `<Button
  overrides={{
    BaseButton: {
      props: { title: 'Pagar com o cartão salvo', 'data-testid': 'pagar' },
    },
  }}
>
  Pagar
</Button>`,
  },
  component: {
    label: 'Componente',
    text: 'Troca a peça inteira por outra sua. Repasse as props que ela recebe.',
    code: `const Loading = () => <span>Aguarde…</span>

<Button isLoading overrides={{ LoadingSpinner: { component: Loading } }}>
  Pagar
</Button>`,
  },
} as const
type Case = keyof typeof cases

const Waiting = () => <span>Aguarde…</span>

function Page() {
  const [kind, setKind] = useState<Case>('style')
  return (
    <>
      <p>
        Um componente é feito de peças menores. A prop <code>overrides</code> alcança cada uma delas pelo nome, para
        mudar o estilo, as props ou a peça toda. É uma <b>saída de emergência</b>, e não o caminho do dia a dia.
      </p>

      <Section title="Três formas">
        <Segmented label="Mudar" value={kind} options={(Object.keys(cases) as Case[]).map((k): [Case, string] => [k, cases[k].label])} onChange={setKind} />
        <p>{cases[kind].text}</p>
        <div className="info" style={{ alignItems: 'center', padding: 24 }}>
          {kind === 'style' && (
            <Button overrides={{ BaseButton: { style: ({ $theme }) => ({ outlineStyle: 'dashed', outlineWidth: '2px', outlineOffset: '3px', outlineColor: $theme.colors.contentWarning }) } }}>Pagar</Button>
          )}
          {kind === 'props' && <Button overrides={{ BaseButton: { props: { title: 'Pagar com o cartão salvo', 'data-testid': 'pagar' } } }}>Pagar</Button>}
          {kind === 'component' && (
            <Button isLoading overrides={{ LoadingSpinner: { component: Waiting } }}>
              Pagar
            </Button>
          )}
        </div>
        <Snippet code={cases[kind].code} />
      </Section>

      <Section title="Antes de usar">
        <Table
          head={['Quero', 'Tente nesta ordem']}
          rows={[
            ['Mudar em todo lugar', 'O tema'],
            ['Uma variação de uma peça Styled', <code>withStyle</code>],
            ['Um ajuste num componente composto', <code>overrides</code>],
            ['Estilizar algo meu', <><code>useStyletron</code> e, se repetir, <code>styled</code></>],
          ]}
        />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            <>Escreva o CSS por extenso: <code>paddingTop</code>, e não <code>padding</code>. Misturar os dois dá resultado imprevisível.</>,
            <>As peças recebem o estado com cifrão, como <code>$isDragged</code> ou <code>$disabled</code>, para usar no estilo.</>,
            'Uma peça que também é componente do Base Web aceita overrides próprios, um dentro do outro.',
            'Quem altera assume o teste nos navegadores: a biblioteca só garante o original.',
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/guides/understanding-overrides/' }
export default doc
