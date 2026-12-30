import { Card } from '@astryxdesign/core/Card'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type Level = 'none' | 'low' | 'med' | 'high'

const levels: [Level, string, string][] = [
  ['none', 'Plano, parte da página. É o padrão de quase tudo', 'Cartão numa grade, aviso no fluxo, botão comum'],
  ['low', 'No fluxo, mas destacado do fundo', 'Cartão em destaque, caixa de conversa'],
  ['med', 'Sobre outro conteúdo, sem cobrir a tela', 'Popover, aviso flutuante, botão flutuante'],
  ['high', 'Sobre a interface inteira, em geral com véu', 'Diálogo modal'],
]

function Page() {
  const [level, setLevel] = useState<Level>('low')

  return (
    <>
      <p>
        A sombra indica a ordem de empilhamento, não o gosto. São três níveis, e a cor da sombra se ajusta ao modo escuro.
        Sombras internas são outra coisa: desenham foco, seleção e validação em campos.
      </p>

      <Section title="Experimente">
        <Segmented label="elevation" value={level} options={['none', 'low', 'med', 'high']} onChange={setLevel} />
        <Card elevation={level} width={240}>
          elevation="{level}"
        </Card>
      </Section>

      <Section title="Que nível usar">
        <Table head={['Nível', 'Situação', 'Exemplos']} rows={levels.map(([l, when, ex]) => [<code>{l}</code>, when, ex])} />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Use a propriedade elevation em vez de escrever box-shadow.',
            'Quem não se sobrepõe a nada fica em none ou low.',
            'Se duas superfícies se cruzam, a de cima tem o nível maior.',
            'Camadas como diálogo, menu e dica já trazem a sombra.',
            'Para contorno decorativo, use borda, não sombra.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/elevation' }

export default page
