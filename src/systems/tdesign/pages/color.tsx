import { useState } from 'react'
import { Cards, Copy, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { resolve, themes } from '../tokens'

const families = {
  Marca: ['--td-brand-color', 10],
  Sucesso: ['--td-success-color', 10],
  Alerta: ['--td-warning-color', 10],
  Erro: ['--td-error-color', 10],
  Cinza: ['--td-gray-color', 14],
} as const
type Family = keyof typeof families

const roles = [
  ['--td-brand-color', 'Ação principal e seleção'],
  ['--td-text-color-link', 'Links'],
  ['--td-success-color', 'Deu certo'],
  ['--td-warning-color', 'Atenção'],
  ['--td-error-color', 'Erro e ações destrutivas'],
  ['--td-bg-color-page', 'Fundo da página'],
  ['--td-bg-color-container', 'Fundo de cartões e campos'],
  ['--td-component-stroke', 'Linhas divisórias'],
  ['--td-component-border', 'Bordas de controles'],
  ['--td-text-color-primary', 'Texto principal'],
  ['--td-text-color-secondary', 'Texto de apoio'],
] as const

const states = ['', '-hover', '-focus', '-active', '-disabled', '-light']

function Page({ dark }: { dark: boolean }) {
  const [family, setFamily] = useState<Family>('Marca')
  const tokens = themes(dark)
  const [prefix, steps] = families[family]
  const swatch = (name: string) => (
    <Copy key={name} text={`var(${name})`} className="color">
      <span style={{ background: resolve(tokens, name) }} />
      <b>{name.replace('--td-', '')}</b>
      <code>{resolve(tokens, name)}</code>
    </Copy>
  )

  return (
    <>
      <p>
        A cor de marca é o <b>azul Tencent</b>. Além dela há quatro funções (sucesso, erro, alerta e link) e uma escala de
        cinzas. Os valores abaixo são os do tema atual, lidos do CSS do pacote.
      </p>

      <Section title="Escalas">
        <p>Clique para copiar o nome da variável. No escuro, os mesmos nomes apontam para outros valores.</p>
        <Segmented label="Família" value={family} options={Object.keys(families) as Family[]} onChange={setFamily} />
        <div className="colors">{Array.from({ length: steps }, (_, i) => swatch(`${prefix}-${i + 1}`))}</div>
      </Section>

      <Section title="Estados">
        <p>
          Cada cor de função tem variantes prontas para o ponteiro em cima, o foco, o clique e o desativado. A escala de
          cinza não tem.
        </p>
        {family === 'Cinza' ? (
          <p>Escolha outra família para ver as variantes.</p>
        ) : (
          <div className="colors">{states.map((s) => swatch(prefix + s))}</div>
        )}
      </Section>

      <Section title="Tokens por papel">
        <Table
          head={['Variável', 'Vale aqui', 'Uso']}
          rows={roles.map(([name, use]) => [<code>{name}</code>, resolve(tokens, name), use])}
        />
      </Section>

      <Section title="Como as paletas são feitas">
        <Cards
          items={[
            { title: 'Funções', text: 'Dez degraus por cor, calculados no espaço HCT para o contraste ficar previsível.' },
            { title: 'Neutros', text: 'Catorze degraus calculados em CIELab, com contraste de 4,5:1 ou mais para o texto comum.' },
            { title: 'Neutros tingidos', text: 'Há a opção de misturar um pouco (8 a 12%) da cor de marca nos cinzas.' },
            { title: 'Paleta estendida', text: 'A documentação soma roxo, ciano, amarelo e rosa (oito matizes), para gráficos e outros casos. O CSS do React traz só as de cima.' },
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/color' }

export default page
