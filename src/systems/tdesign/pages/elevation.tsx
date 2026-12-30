import { Copy, Points, Section } from '../../page'
import type { PageDoc } from '../../types'
import { resolve, themes } from '../tokens'

const levels = [
  ['--td-shadow-1', 'Baixa', 'O que sobe um pouco, como um elemento com o ponteiro em cima.'],
  ['--td-shadow-2', 'Média', 'Menus suspensos, seletores e balões de confirmação.'],
  ['--td-shadow-3', 'Alta', 'O que fica por cima de tudo, como mensagens e notificações.'],
]

function Page({ dark }: { dark: boolean }) {
  const tokens = themes(dark)

  return (
    <>
      <p>
        São <b>três sombras</b>: quanto mais alto o elemento está em relação à página, mais espalhada ela é. Os níveis vêm dos
        comentários dos próprios tokens.
      </p>

      <Section title="Os três níveis">
        <p>Clique para copiar a variável.</p>
        <div className="cards">
          {levels.map(([name, title, use]) => (
            <Copy key={name} text={`box-shadow: var(${name});`} className="info" style={{ boxShadow: `var(${name})`, background: 'var(--td-bg-color-container)', textAlign: 'left' }}>
              <strong>{title}</strong>
              <code>{name.replace('--td-', '')}</code>
              <span>{use}</span>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Valores no tema atual">
        {levels.map(([name]) => (
          <p key={name}>
            <code>{name}</code>: <code>{resolve(tokens, name)}</code>
          </p>
        ))}
      </Section>

      <Section title="Na prática">
        <Points
          items={[
            'Cartão parado na página não precisa de sombra: use linha e cor de fundo.',
            'No escuro a sombra aparece pouco; a diferença de fundo ajuda a separar as camadas.',
            'Balões e mensagens somam um contorno interno (--td-shadow-inset-*).',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/custom-theme' }

export default page
