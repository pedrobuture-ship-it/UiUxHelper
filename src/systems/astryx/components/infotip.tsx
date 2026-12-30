import { InfoTip, type InfoTipProps } from '@astryxdesign/core/InfoTip'
import { Text } from '@astryxdesign/core/Text'
import { jsx, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('content', 'Ajuda', 'Soma das vendas pagas, sem o frete.'),
    txt('label', 'Nome do botão', 'Sobre este número'),
    choice('size', 'Tamanho', 'sm', [['xsm', '12'], ['sm', '16'], ['md', '20'], ['lg', '24']]),
  ],
  Preview: ({ values }) => (
    <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
      <Text type="large">Receita líquida</Text>
      <InfoTip content={String(values.content)} label={String(values.label)} size={values.size as InfoTipProps['size']} />
    </span>
  ),
  Usage: () => (
    <Usage
      intro={<>InfoTip é o botãozinho <b>"i"</b> que mostra uma explicação ao apontar, focar ou tocar.</>}
      sections={[
        {
          title: 'Extra, não essencial',
          good: { caption: 'Explica um termo para quem quiser.', node: <div className="row">Churn <InfoTip content="Clientes que cancelaram no período." /></div> },
          bad: { caption: 'O que é preciso saber para concluir a tarefa fica escrito na tela.', node: <div className="row">Excluir conta <InfoTip content="Isto apaga tudo para sempre." /></div> },
        },
      ]}
      tips={['Texto curto e sem links; para conteúdo interativo, Popover ou HoverCard.']}
    />
  ),
  code: (v) => example({ imports: ['InfoTip'], body: jsx('InfoTip', [str('content', v.content), str('label', v.label, ''), str('size', v.size, 'sm')]) }),
  props: propTable<InfoTipProps>()([
    { name: 'content', type: 'ReactNode', default: '—', description: 'Texto de ajuda.' },
    { name: 'label', type: 'string', default: "'More information'", description: 'Nome do botão.' },
    { name: 'size', type: "'xsm' | 'sm' | 'md' | 'lg'", default: "'sm'", description: 'Tamanho do ícone.' },
  ]),
}

export default doc
