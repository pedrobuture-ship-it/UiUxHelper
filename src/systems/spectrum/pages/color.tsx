import { InlineAlert, Heading, Content, StatusLight } from '@react-spectrum/s2'
import { useState } from 'react'
import { Cards, Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'
import { token, tokenNames } from '../tokens'

const families = [
  ['gray', 'Cinza'],
  ['blue', 'Azul'],
  ['red', 'Vermelho'],
  ['orange', 'Laranja'],
  ['yellow', 'Amarelo'],
  ['green', 'Verde'],
  ['cyan', 'Ciano'],
  ['indigo', 'Índigo'],
  ['purple', 'Roxo'],
  ['fuchsia', 'Fúcsia'],
  ['magenta', 'Magenta'],
] as const
type Family = (typeof families)[number][0]

const step = (name: string) => Number(name.slice(name.lastIndexOf('-') + 1))
const ramp = (family: string) => tokenNames.filter((n) => new RegExp(`^${family}-\\d+$`).test(n)).sort((a, b) => step(a) - step(b))

const roles = [
  ['neutral-content-color-default', 'Texto'],
  ['neutral-subdued-content-color-default', 'Texto secundário'],
  ['accent-content-color-default', 'Texto em destaque e links'],
  ['accent-background-color-default', 'Fundo da ação principal'],
  ['positive-background-color-default', 'Deu certo'],
  ['notice-background-color-default', 'Atenção'],
  ['negative-background-color-default', 'Erro'],
  ['informative-background-color-default', 'Informação'],
  ['focus-indicator-color', 'Contorno de foco'],
]

function Page({ dark }: { dark: boolean }) {
  const theme = dark ? 'dark' : 'light'
  const [family, setFamily] = useState<Family>('gray')

  return (
    <>
      <p>
        No Spectrum a cor cria hierarquia, sinaliza sentido e guia a atenção. O sistema evita cor sem função, para que ação, estado e aviso apareçam.
      </p>

      <Section title="Três princípios">
        <Cards
          items={[
            { title: 'Acessível', text: 'As combinações são escolhidas para funcionar para todos, em produtos e ajustes diferentes.' },
            { title: 'Escalável', text: 'Cores, cinzas, temas e contraste se relacionam do mesmo jeito em qualquer superfície.' },
            { title: 'Com propósito', text: 'Cor para hierarquia, sentido e atenção; o resto fica neutro.' },
          ]}
        />
      </Section>

      <Section title="Paleta">
        <p>Os valores mudam com o tema da página. Clique para copiar o nome do token.</p>
        <Segmented label="Família" value={family} options={families.map(([v, t]) => [v, t] as [Family, string])} onChange={setFamily} />
        <div className="colors">
          {ramp(family).map((name) => (
            <Copy key={name} text={name} className="color">
              <span style={{ background: token(name, theme) }} />
              <b>{name}</b>
              <code>{token(name, theme)}</code>
            </Copy>
          ))}
        </div>
        {family === 'gray' && <p>Os cinzas 25, 50 e 75 são dos fundos; 100 a 300, de fundos e bordas de pouco contraste; 800 e 900, de texto e componentes de muito contraste.</p>}
      </Section>

      <Section title="Cores com papel">
        <Table
          head={['Token', 'Uso', 'Valor']}
          rows={roles.map(([name, use]) => [
            <code>{name}</code>,
            use,
            <code>
              <span aria-hidden="true" style={{ display: 'inline-block', width: 10, height: 10, marginRight: 6, background: token(name, theme), border: '1px solid var(--colorNeutralStroke1)' }} />
              {token(name, theme)}
            </code>,
          ])}
        />
      </Section>

      <Section title="Nunca só a cor">
        <p>Todo aviso dado por cor leva também texto ou ícone.</p>
        <Live className="sp-col">
          <StatusLight variant="positive">Publicado</StatusLight>
          <InlineAlert variant="negative">
            <Heading>Falha no envio</Heading>
            <Content>O arquivo passa de 10 MB.</Content>
          </InlineAlert>
        </Live>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Não crie cores próprias nem altere os tons com funções de CSS: eles foram calculados para ficar uniformes.',
            'Use os tokens de cinza e de cor próprios para texto e ícones: eles garantem o contraste sobre os fundos do sistema.',
            'Evite cores vivas lado a lado: dão ilusão de vibração e podem sumir uma na outra.',
            'Sobre fotos ou fundos coloridos, use componentes pretos ou brancos estáticos.',
            'A maioria das cores cheias leva texto branco; amarelo, laranja, chartreuse e celery pedem texto preto.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/color/colors' }

export default page
