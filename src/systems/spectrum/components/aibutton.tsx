import { AIButton, type AIButtonProps } from '@react-spectrum/ai'
import { useState } from 'react'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Demo({ v }: { v: Partial<Values> }) {
  const [count, setCount] = useState(0)
  const label = String(v.label ?? 'Resumir')
  return (
    <div className="sp-col">
      <AIButton
        size={(v.size ?? 'M') as AIButtonProps['size']}
        brandColor={String(v.brandColor || '') || undefined}
        isDisabled={v.isDisabled as boolean}
        aria-label={label ? undefined : 'Resumir com IA'}
        onPress={() => setCount(count + 1)}
      >
        {label || undefined}
      </AIButton>
      <p role="status">{count > 0 && `Acionado ${count} ${count === 1 ? 'vez' : 'vezes'}.`}</p>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Resumir', { prop: false, hint: 'Vazio deixa só o ícone; o nome vai no aria-label.' }),
    choice('size', 'Tamanho', 'M', [['M', 'M'], ['L', 'G'], ['XL', 'GG']], { hint: 'A biblioteca aceita P, mas a diretriz do Spectrum não usa.' }),
    choice('brandColor', 'Cor da marca', '', [['', 'Padrão'], ['#0f766e', 'Verde'], ['#b45309', 'Âmbar']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          AIButton <b>dispara uma ação de IA</b>, com o ícone próprio e um fundo que o separa dos demais botões. Para qualquer outra ação, use <b>Button</b>.
        </>
      }
      sections={[
        {
          title: 'Um por tela',
          good: { caption: 'Um destaque para a principal ação de IA; o resto em botões comuns.', node: <Demo v={{ label: 'Gerar resumo' }} /> },
          bad: {
            caption: 'Vários juntos disputam a atenção e nenhum se destaca.',
            node: (
              <div className="row">
                <Demo v={{ label: 'Gerar' }} />
                <Demo v={{ label: 'Traduzir' }} />
              </div>
            ),
          },
        },
      ]}
      tips={['Rótulo curto, com verbo.', 'Não use para vender assinatura nem como chamada de propaganda.', 'Ao lado dele, a segunda ação é um Button secundário.']}
    />
  ),
  code: (v) =>
    example({
      ai: ['AIButton'],
      body: jsx(
        'AIButton',
        [
          str('size', v.size, 'M'),
          str('brandColor', v.brandColor, ''),
          flag('isDisabled', v.isDisabled),
          v.label ? false : { key: 'label', text: 'aria-label="Resumir com IA"' },
          { text: 'onPress={() => console.log("resumir")}' },
        ],
        v.label ? [text('label', v.label)] : undefined,
      ),
    }),
  props: propTable<AIButtonProps>()([
    { name: 'children', type: 'string', default: '—', description: 'Rótulo; o ícone é do próprio componente.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'brandColor', type: 'string', default: '—', description: 'Cor do fundo em gradiente.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'onPress', type: '(e: PressEvent) => void', default: '—', description: 'Ação.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome quando não há rótulo.' },
  ]),
}

export default doc
