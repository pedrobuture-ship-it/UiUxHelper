import { Markdown, type MarkdownProps } from '@astryxdesign/core/Markdown'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const samples = {
  full: `# Entrega

Os pedidos saem em **até 2 dias úteis** [guia].

- Frete grátis acima de R$ 150
- Rastreio por e-mail

| Região | Prazo |
| --- | --- |
| Sudeste | 3 dias |
| Norte | 9 dias |

\`\`\`ts
const prazo = 3
\`\`\``,
  short: 'Pedido **enviado**. Acompanhe pelo [código de rastreio](https://exemplo.com.br/r).',
  list: '## Para levar\n\n1. Documento\n2. Comprovante\n\n> Chegue 15 minutos antes.\n\n- [x] Inscrição\n- [ ] Pagamento',
}

const sources = { guia: { title: 'Guia de entrega', url: 'https://exemplo.com.br/entrega' } }

const doc: ComponentDoc = {
  controls: [
    choice('sample', 'Exemplo', 'full', [['full', 'Completo'], ['short', 'Uma frase'], ['list', 'Listas']], { prop: 'children' }),
    choice('density', 'Densidade', 'default', [['default', 'Padrão'], ['compact', 'Compacta']]),
    choice('citationStyle', 'Citação', 'label', [['label', 'Título'], ['number', 'Número']]),
    range('headingLevelStart', '# vale título de nível', 3, [1, 6, 1]),
    bool('isStreaming', 'Chegando aos poucos', false, { hint: 'Para respostas transmitidas.' }),
  ],
  Preview: ({ values }) => (
    <NoNavigation className="ax-wide">
      <Markdown
        density={values.density as MarkdownProps['density']}
        citationStyle={values.citationStyle as MarkdownProps['citationStyle']}
        headingLevelStart={Number(values.headingLevelStart) as 1}
        isStreaming={values.isStreaming as boolean}
        sources={sources}
      >
        {samples[values.sample as keyof typeof samples]}
      </Markdown>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={<>Markdown transforma <b>texto em Markdown</b> nos componentes do sistema: bom para conteúdo de usuários, respostas de IA e documentação.</>}
      sections={[
        {
          title: 'Conteúdo ou leiaute',
          good: { caption: 'Texto que chega pronto, de fora.', node: <Markdown headingLevelStart={4}>{'## Novidades\n\nAgora há **modo escuro**.'}</Markdown> },
          bad: { caption: 'Tela montada por você usa Heading e Text direto.', node: <div>botões e campos escritos como Markdown</div> },
        },
      ]}
      tips={['headingLevelStart encaixa os títulos no esquema da página.', 'Se escrever renderizadores próprios, sanear o conteúdo é com você.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Markdown'],
      setup: ["const texto = '## Entrega\\n\\nSai em **2 dias**.'", ''],
      body: jsx(
        'Markdown',
        [str('density', v.density, 'default'), str('citationStyle', v.citationStyle, 'label'), num('headingLevelStart', v.headingLevelStart, 1), flag('isStreaming', v.isStreaming)],
        [line('{texto}', 'sample')],
      ),
    }),
  props: propTable<MarkdownProps>()([
    { name: 'children', type: 'string', default: '—', description: 'O Markdown.' },
    { name: 'density', type: "'default' | 'compact'", default: "'default'", description: 'Espaço entre blocos.' },
    { name: 'headingLevelStart', type: '1…6', default: '1', description: 'Nível HTML de #.' },
    { name: 'isStreaming', type: 'boolean', default: 'false', description: 'Entrada suave de texto transmitido.' },
    { name: 'sources', type: 'Record<id, fonte>', default: '—', description: 'Liga [id] a uma citação.' },
    { name: 'citationStyle', type: "'label' | 'number'", default: "'label'", description: 'Formato da citação.' },
    { name: 'contentWidth', type: 'number | string', default: '680', description: 'Largura de leitura.' },
    { name: 'onLinkClick', type: '(href, event) => void | false', default: '—', description: 'Intercepta links.' },
  ]),
}

export default doc
