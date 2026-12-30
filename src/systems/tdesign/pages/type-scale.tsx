import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { resolve, themes } from '../tokens'

const styles = [
  'display-large', 'display-medium', 'headline-large', 'headline-medium', 'headline-small', 'title-extraLarge', 'title-large',
  'title-medium', 'title-small', 'body-large', 'body-medium', 'body-small',
]

const textColors = [
  ['--td-text-color-primary', 'Principal'],
  ['--td-text-color-secondary', 'Secundário'],
  ['--td-text-color-placeholder', 'Marcador de campo'],
  ['--td-text-color-disabled', 'Desativado'],
]

const stack = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Source Han Sans CN", sans-serif'

function Page({ dark }: { dark: boolean }) {
  const [weight, setWeight] = useState<'400' | '600'>('400')
  const tokens = themes(dark)
  const px = (name: string) => resolve(tokens, name)

  return (
    <>
      <p>
        O texto usa as <b>fontes do sistema</b>: cada aparelho mostra a sua. A escala parte de 14px para o corpo no
        computador, com 12px como o menor tamanho.
      </p>

      <Section title="Escala">
        <p>Clique para copiar o estilo completo (peso, tamanho, altura de linha e família).</p>
        <Segmented label="Peso de exemplo" value={weight} options={['400', '600']} onChange={setWeight} />
        <div className="stack" style={{ gap: 0 }}>
          {styles.map((name) => (
            <Copy key={name} text={`font: var(--td-font-${name});`} className="type">
              <code>
                {name} · {px(`--td-font-size-${name}`)} / {px(`--td-line-height-${name}`)}
              </code>
              <span style={{ fontSize: px(`--td-font-size-${name}`), lineHeight: px(`--td-line-height-${name}`), fontWeight: Number(weight) }}>
                Pedido nº 2026
              </span>
            </Copy>
          ))}
        </div>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Altura de linha = tamanho da fonte + 8px.',
            'Só dois pesos: 400 (normal) e 600 (destaque). No Windows, pesos abaixo de 600 podem sair iguais ao normal.',
            'Nos tamanhos pequenos o passo é de 2px; nos grandes, os saltos crescem (+4, +8, +12, +16).',
            'Em tabelas, use algarismos de mesma largura (font-variant-numeric: tabular-nums), para os números alinharem.',
          ]}
        />
      </Section>

      <Section title="Cor do texto">
        <p>Quatro níveis, feitos com opacidade sobre preto ou branco.</p>
        <Table
          head={['Nível', 'Variável', 'Vale aqui', 'Amostra']}
          rows={textColors.map(([name, label]) => [label, <code>{name}</code>, px(name), <span style={{ color: `var(${name})` }}>Texto de exemplo</span>])}
        />
      </Section>

      <Section title="Família">
        <p>
          O guia recomenda começar pelas fontes de cada sistema. O CSS do pacote declara outra pilha (PingFang SC, Microsoft
          YaHei, Arial); esta pasta mantém a do pacote e só acrescenta <code>sans-serif</code> no fim.
        </p>
        <Copy text={stack} className="type">
          <code>pilha sugerida no guia</code>
          <span style={{ fontFamily: stack }}>Texto 123</span>
        </Copy>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/fonts' }

export default page
