import { Badge, tokens, webDarkTheme, webLightTheme, type Theme } from '@fluentui/react-components'
import { CheckmarkCircleRegular, DismissCircleRegular } from '@fluentui/react-icons'
import { useState } from 'react'
import { Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

type Token = keyof Theme

const groups: Record<string, Token[]> = {
  Fundos: ['colorNeutralBackground1', 'colorNeutralBackground2', 'colorNeutralBackground3', 'colorNeutralBackground4', 'colorNeutralBackground5', 'colorNeutralBackground6'],
  'Texto e bordas': ['colorNeutralForeground1', 'colorNeutralForeground2', 'colorNeutralForeground3', 'colorNeutralForeground4', 'colorNeutralStroke1', 'colorNeutralStroke2'],
  Marca: ['colorBrandBackground', 'colorBrandBackground2', 'colorBrandForeground1', 'colorBrandForeground2', 'colorBrandStroke1', 'colorBrandForegroundLink'],
  Status: ['colorStatusSuccessBackground3', 'colorStatusSuccessForeground1', 'colorStatusWarningBackground3', 'colorStatusWarningForeground1', 'colorStatusDangerBackground3', 'colorStatusDangerForeground1'],
}

const states = ['', 'Hover', 'Pressed', 'Selected'] as const
const stateNames = ['Repouso', 'Hover', 'Pressionado', 'Selecionado']

function Swatch({ name, theme, label }: { name: Token; theme: Theme; label?: string }) {
  return (
    <Copy text={`tokens.${name}`} className="color">
      <span style={{ background: tokens[name] as string }} />
      <b>{label ?? name}</b>
      <code>{String(theme[name])}</code>
    </Copy>
  )
}

function Page({ dark }: { dark: boolean }) {
  const theme = dark ? webDarkTheme : webLightTheme
  const [group, setGroup] = useState('Fundos')

  return (
    <>
      <p>
        O Fluent separa as cores em três paletas. A <b>neutra</b> (preto, branco e cinzas) forma superfícies, texto e
        estrutura. A <b>compartilhada</b> é comum aos apps do Microsoft 365 e aparece em avatares, calendários e
        badges. A de <b>marca</b> identifica cada produto.
      </p>

      <Section title="Tokens">
        <p>Clique numa cor para copiar o token. Troque o tema no topo da janela para ver os valores mudarem.</p>
        <Segmented label="Grupo" value={group} options={Object.keys(groups)} onChange={setGroup} />
        <div className="colors">
          {groups[group].map((name) => (
            <Swatch key={name} name={name} theme={theme} />
          ))}
        </div>
      </Section>

      <Section title="Estados de interação">
        <p>
          No tema claro, o componente escurece do repouso ao hover e à seleção. No foco a cor não muda: entra um
          contorno mais grosso, para separar mouse de teclado. No Windows é o contrário, os controles clareiam.
        </p>
        {(['colorNeutralBackground1', 'colorBrandBackground'] as const).map((base) => (
          <div key={base} className="colors">
            {states.map((state, i) => (
              <Swatch key={state} name={`${base}${state}`} theme={theme} label={stateNames[i]} />
            ))}
          </div>
        ))}
      </Section>

      <Section title="Cores com significado">
        <p>
          Vermelho para perigo, amarelo para atenção, verde para algo positivo. Elas sempre carregam informação: não
          use como enfeite. E a cor nunca pode ser o único sinal.
        </p>
        <Compare
          good={{
            caption: 'Ícone e texto dizem o mesmo que a cor.',
            node: (
              <div className="row">
                <Badge color="success" icon={<CheckmarkCircleRegular />}>Pago</Badge>
                <Badge color="danger" icon={<DismissCircleRegular />}>Atrasado</Badge>
              </div>
            ),
          }}
          bad={{
            caption: 'Quem não distingue as cores não sabe qual é qual.',
            node: (
              <div className="row">
                <Badge color="success" />
                <Badge color="danger" />
              </div>
            ),
          }}
        />
      </Section>

      <Section title="Cor de marca">
        <p>
          Cada produto do Microsoft 365 tem a sua: Outlook, Word, Excel, Teams, PowerPoint e outros. Serve para botões
          principais e estados selecionados.
        </p>
        <Points
          items={[
            'Não cubra grandes superfícies com a cor de marca: a hierarquia some.',
            'Superfícies mais claras puxam o olhar para a área principal.',
            'No tema escuro, as cores compartilhadas mudam de saturação e brilho para cansar menos.',
            'Garanta contraste para baixa visão e daltonismo, e deixe a pessoa personalizar quando der.',
          ]}
        />
      </Section>

      <Section title="Duas camadas de nomes">
        <Table
          head={['Camada', 'O que é', 'Exemplo']}
          rows={[
            ['Global', 'O valor puro, sem contexto.', <code>#0f6cbd</code>],
            ['Alias', 'O papel da cor. É a que se usa.', <code>colorBrandBackground</code>],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/color' }
export default page
