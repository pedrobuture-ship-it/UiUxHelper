import { Content, Heading, InlineAlert, type InlineAlertProps } from '@react-spectrum/s2'
import { jsx, propTable, str, text } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): Omit<InlineAlertProps, 'children'> => ({
  variant: v.variant as InlineAlertProps['variant'],
  fillStyle: v.fillStyle as InlineAlertProps['fillStyle'],
})

const doc: ComponentDoc = {
  controls: [
    txt('heading', 'Título', 'Pagamento recusado', { prop: false }),
    txt('content', 'Texto', 'Confira os dados do cartão ou use outro.', { prop: false }),
    choice('variant', 'Tipo', 'negative', [['neutral', 'Neutro'], ['informative', 'Informação'], ['positive', 'Sucesso'], ['notice', 'Atenção'], ['negative', 'Erro']]),
    choice('fillStyle', 'Preenchimento', 'border', [['border', 'Borda'], ['subtleFill', 'Suave'], ['boldFill', 'Forte']]),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <InlineAlert {...toProps(values)}>
        <Heading>{String(values.heading)}</Heading>
        <Content>{String(values.content)}</Content>
      </InlineAlert>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          InlineAlert é um <b>aviso dentro da página</b>, ao lado daquilo de que fala, e fica até a situação mudar.
        </>
      }
      sections={[
        {
          title: 'Dizer o que fazer',
          good: {
            caption: 'O problema e a saída.',
            node: (
              <InlineAlert variant="notice">
                <Heading>Cartão vencendo</Heading>
                <Content>Atualize até 10/03 para não perder o plano.</Content>
              </InlineAlert>
            ),
          },
          bad: {
            caption: 'Alarma sem informar.',
            node: (
              <InlineAlert variant="negative">
                <Heading>Atenção!</Heading>
                <Content>Algo deu errado.</Content>
              </InlineAlert>
            ),
          },
        },
      ]}
      tips={['Para confirmações passageiras, use Toast; para exigir decisão, AlertDialog.', 'Muitos avisos na mesma tela se anulam.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Content', 'Heading', 'InlineAlert'],
      body: jsx('InlineAlert', [str('variant', v.variant, 'neutral'), str('fillStyle', v.fillStyle, 'border')], [...jsx('Heading', [], [text('heading', v.heading)]), ...jsx('Content', [], [text('content', v.content)])]),
    }),
  props: propTable<InlineAlertProps>()([
    { name: 'variant', type: "'neutral' | 'informative' | 'positive' | 'notice' | 'negative'", default: "'neutral'", description: 'Tipo do aviso.' },
    { name: 'fillStyle', type: "'border' | 'subtleFill' | 'boldFill'", default: "'border'", description: 'Aparência.' },
    { name: 'autoFocus', type: 'boolean', default: 'false', description: 'Leva o foco ao aviso quando aparece.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Heading e Content.' },
  ]),
}

export default doc
