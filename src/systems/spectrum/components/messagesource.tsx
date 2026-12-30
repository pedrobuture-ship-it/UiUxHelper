import { MessageSource, SourceList, SourceListItem, type MessageSourceProps } from '@react-spectrum/ai'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const sources = [
  ['Relatório de vendas de novembro', 'https://exemplo.com.br/vendas'],
  ['Planilha de estoque', 'https://exemplo.com.br/estoque'],
  ['Ata da reunião de metas', 'https://exemplo.com.br/metas'],
  ['Pesquisa com clientes', 'https://exemplo.com.br/pesquisa'],
]

function Demo({ v }: { v: Partial<Values> }) {
  const count = Number(v.count ?? 3)
  return (
    <div className="sp-narrow">
      <MessageSource
        key={String(v.defaultExpanded)}
        label={String(v.label ?? 'Fontes')}
        size={(v.size ?? 'M') as MessageSourceProps['size']}
        defaultExpanded={v.defaultExpanded as boolean}
        isDisabled={v.isDisabled as boolean}
      >
        <SourceList key={count}>
          {sources.slice(0, count).map(([name, href]) => (
            <SourceListItem key={href} href={href} target="_blank">
              {name}
            </SourceListItem>
          ))}
        </SourceList>
      </MessageSource>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Título', 'Fontes'),
    range('count', 'Quantidade de fontes', 3, [1, 4, 1], { prop: false }),
    choice('size', 'Tamanho', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']]),
    bool('defaultExpanded', 'Começar aberto', true),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          MessageSource lista, numeradas e recolhíveis, as <b>fontes de uma resposta</b>, para que a pessoa possa conferir o que o assistente afirmou.
        </>
      }
      sections={[
        {
          title: 'Nome da fonte',
          good: { caption: 'O título do documento diz o que há nele.', node: <Demo v={{ count: 2, defaultExpanded: true }} /> },
          bad: { caption: 'Endereços crus não deixam escolher o que abrir.', node: <span>exemplo.com.br/d/8f3a…</span> },
        },
      ]}
      tips={['Liste só o que foi usado na resposta.', 'Avise quando uma fonte não puder ser aberta por quem lê.']}
    />
  ),
  code: (v) =>
    example({
      ai: ['MessageSource', 'SourceList', 'SourceListItem'],
      body: jsx(
        'MessageSource',
        [str('label', v.label), str('size', v.size, 'M'), flag('defaultExpanded', v.defaultExpanded), flag('isDisabled', v.isDisabled)],
        jsx(
          'SourceList',
          [],
          sources.slice(0, Number(v.count)).map(([name, href]) => line(`<SourceListItem href="${href}" target="_blank">${name}</SourceListItem>`, 'count')),
        ),
      ),
    }),
  props: propTable<MessageSourceProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Título que abre a lista.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'isExpanded', type: 'boolean', default: '—', description: 'Abre e fecha, controlado.' },
    { name: 'defaultExpanded', type: 'boolean', default: 'false', description: 'Começa aberto.' },
    { name: 'onExpandedChange', type: '(isExpanded: boolean) => void', default: '—', description: 'Avisa quando abre ou fecha.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Impede abrir.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Um SourceList com SourceListItem.' },
  ]),
}

export default doc
