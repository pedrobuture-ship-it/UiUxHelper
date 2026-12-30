import { useState } from 'react'
import { ClickableCard, type ClickableCardProps } from '@astryxdesign/core/ClickableCard'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ values }: { values: Values }) {
  const [count, setCount] = useState(0)
  return (
    <div className="ax-narrow">
      <ClickableCard label="Abrir o relatório de vendas" onClick={() => setCount(count + 1)} variant={values.variant as ClickableCardProps['variant']} elevation={values.elevation as ClickableCardProps['elevation']} isDisabled={values.isDisabled as boolean}>
        <Heading level={3}>Vendas</Heading>
        <Text type="supporting">Acionado {count} vezes</Text>
      </ClickableCard>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Fundo', 'default', [['default', 'Padrão'], ['muted', 'Suave'], ['blue', 'Azul']]),
    choice('elevation', 'Sombra', 'low', [['none', 'Nenhuma'], ['low', 'Baixa'], ['med', 'Média']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>ClickableCard é um cartão <b>inteiro clicável</b> que leva a um detalhe ou dispara uma ação.</>}
      sections={[
        {
          title: 'Abrir ou marcar',
          good: { caption: 'Abre a página do projeto.', node: <ClickableCard label="Abrir projeto Site" onClick={() => {}}><Text>Projeto Site →</Text></ClickableCard> },
          bad: { caption: 'Para marcar opções, use SelectableCard.', node: <ClickableCard label="Escolher plano" onClick={() => {}}><Text>☐ Plano anual</Text></ClickableCard> },
        },
      ]}
      tips={['Botões e links dentro do cartão continuam funcionando sozinhos.', 'O label dá nome ao alvo: descreva o destino.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['ClickableCard', 'Text'],
      body: jsx(
        'ClickableCard',
        [line('label="Abrir o relatório de vendas"'), line('onClick={() => {}}'), str('variant', v.variant, 'default'), str('elevation', v.elevation, 'none'), flag('isDisabled', v.isDisabled)],
        [line('<Text>Vendas</Text>')],
      ),
    }),
  props: propTable<ClickableCardProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome acessível.' },
    { name: 'onClick', type: '(e) => void', default: '—', description: 'Ação do cartão.' },
    { name: 'href', type: 'string', default: '—', description: 'Destino, como link.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa, sem sair do Tab.' },
    { name: 'variant', type: "'default' | 'muted' | cores", default: "'default'", description: 'Fundo.' },
    { name: 'elevation', type: "'none' | 'low' | 'med' | 'high'", default: "'none'", description: 'Sombra.' },
  ]),
}

export default doc
