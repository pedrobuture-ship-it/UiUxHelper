import { Button, Tooltip, type TooltipProps } from '@fluentui/react-components'
import { SaveRegular } from '@fluentui/react-icons'
import { bool, choice, txt, variant } from '../../controls'
import { example, flag, jsx, line, propTable, str } from '../../code'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const doc: ComponentDoc = {
  controls: [
    variant('appearance', 'Aparência', 'normal', { normal: 'O padrão.', inverted: 'Cores invertidas.' }),
    txt('content', 'Texto', 'Salvar (Ctrl+S)', { hint: 'Texto puro e curto. Não repita o que já está escrito.' }),
    choice('positioning', 'Posição', 'above', [['above', 'Cima'], ['below', 'Baixo'], ['before', 'Antes'], ['after', 'Depois']]),
    choice('relationship', 'Relação', 'label', [['label', 'Rótulo', 'O texto é o nome do botão (só ícone).'], ['description', 'Descrição', 'Complementa o nome que já existe.']]),
    bool('withArrow', 'Seta', true),
  ],

  Preview: ({ values }) => (
    <Tooltip
      content={String(values.content)}
      relationship={values.relationship as TooltipProps['relationship']}
      appearance={values.appearance as TooltipProps['appearance']}
      positioning={values.positioning as TooltipProps['positioning']}
      withArrow={values.withArrow as boolean}
    >
      <Button icon={<SaveRegular />} size="large" />
    </Tooltip>
  ),
  Sample: ({ option }) => (
    <Tooltip content="Dica" relationship="label" appearance={option as TooltipProps['appearance']}>
      <Button size="small">Aa</Button>
    </Tooltip>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Uma <b>informação curta e complementar</b> que aparece ao passar o mouse ou focar. Para conteúdo com
          botões ou formatação, use <b>Popover</b>.
        </>
      }
      sections={[
        {
          title: 'Conteúdo',
          good: {
            caption: 'Dá nome a um botão só com ícone.',
            node: (
              <Tooltip content="Salvar" relationship="label">
                <Button icon={<SaveRegular />} />
              </Tooltip>
            ),
          },
          bad: {
            caption: 'Repete o texto que já está visível.',
            node: (
              <Tooltip content="Salvar" relationship="description">
                <Button>Salvar</Button>
              </Tooltip>
            ),
          },
        },
      ]}
      tips={['Passe o mouse nos exemplos.', 'Nada essencial: no toque, ele quase não aparece.', 'Em controle desativado, explique como ativar.']}
    />
  ),

  code: (v) =>
    example({
      imports: ['Button', 'Tooltip'],
      extraImports: [{ text: "import { SaveRegular } from '@fluentui/react-icons'" }],
      body: jsx(
        'Tooltip',
        [
          str('content', v.content),
          str('relationship', v.relationship),
          str('appearance', v.appearance, 'normal'),
          str('positioning', v.positioning, 'above'),
          flag('withArrow', v.withArrow),
        ],
        [line('<Button icon={<SaveRegular />} />')],
      ),
    }),

  props: propTable<TooltipProps>()([
    { name: 'content', type: 'Slot', default: '—', description: 'Texto da dica.' },
    { name: 'relationship', type: "'label' | 'description' | 'inaccessible'", default: 'obrigatório', description: 'Papel para leitores de tela.' },
    { name: 'appearance', type: "'normal' | 'inverted'", default: "'normal'", description: 'Cores.' },
    { name: 'positioning', type: 'string | object', default: "'above'", description: 'Onde aparece.' },
    { name: 'withArrow', type: 'boolean', default: 'false', description: 'Seta.' },
    { name: 'showDelay', type: 'number', default: '250', description: 'Atraso para aparecer, em ms.' },
    { name: 'hideDelay', type: 'number', default: '250', description: 'Atraso para sumir, em ms.' },
  ]),
}

export default doc
