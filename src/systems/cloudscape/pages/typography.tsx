import { useState } from 'react'
import { Copy, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { jsName, token } from '../tokens'

const styles = [
  ['display-l', 'Destaque em páginas de entrada'],
  ['heading-xl', 'Título da página (h1)'],
  ['heading-l', 'Título de contêiner (h2)'],
  ['heading-m', 'Seção de cartão (h3)'],
  ['heading-s', 'Título de parágrafo (h4)'],
  ['heading-xs', 'Divisão de parágrafo (h5)'],
  ['body-m', 'Texto corrido'],
  ['body-s', 'Descrições, erros de campo'],
]

function Page() {
  const [sample, setSample] = useState('Fila de pedidos 0123')

  return (
    <>
      <p>
        A fonte do Cloudscape é a <b>Open Sans</b>, incluída no pacote de estilos globais. Os pesos dão hierarquia: claro nos
        destaques grandes, normal no texto, negrito nos títulos.
      </p>

      <Section title="Escala">
        <label className="control">
          Texto de amostra
          <input value={sample} onChange={(e) => setSample(e.target.value)} />
        </label>
        {styles.map(([name, use]) => {
          const size = token(`font-size-${name}`)
          const line = token(`line-height-${name}`)
          return (
            <Copy key={name} text={jsName(`font-size-${name}`)} className="type">
              <span>
                <code>{name}</code>
                <br />
                <small>
                  {size} / {line}
                </small>
              </span>
              <span style={{ fontSize: size, lineHeight: line, fontWeight: name.startsWith('body') ? 400 : 700, fontFamily: token('font-family-base') }} title={use}>
                {sample || use}
              </span>
            </Copy>
          )
        })}
      </Section>

      <Section title="Onde usar">
        <Table head={['Estilo', 'Uso']} rows={styles.map(([name, use]) => [<code>{name}</code>, use])} />
      </Section>

      <Section title="Fonte monoespaçada">
        <p>
          <code>{token('font-family-monospace')}</code>
        </p>
        <Points items={['Código e saídas de programa.', 'Números em tabelas de dados.', 'Datas e horas que mudam.', 'Endereços IP e identificadores.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/visual-foundation/typography/' }

export default page
