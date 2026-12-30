import { Button, KIND, SHAPE, SIZE, type ButtonProps } from 'baseui/button'
import { ArrowRight, Plus } from 'baseui/icon'
import { flag, jsx, propTable, text } from '../../code'
import { bool, choice, select, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, from } from '../kit'

const kinds = {
  primary: 'A ação principal da tela, uma só.',
  secondary: 'Alternativa ao lado da principal.',
  tertiary: 'Ações discretas, sem fundo.',
  dangerPrimary: 'Apaga ou não tem volta.',
}

const doc: ComponentDoc = {
  controls: [
    variant('kind', 'Tipo', 'primary', kinds),
    txt('label', 'Texto', 'Pedir viagem', { prop: 'children' }),
    select('size', 'Tamanho', 'default', ['mini', 'xSmall', 'small', 'compact', 'medium', 'default', 'large']),
    choice('shape', 'Forma', 'default', [['default', 'Padrão'], ['pill', 'Pílula'], ['square', 'Quadrado']]),
    bool('start', 'Ícone antes', false, { prop: 'startEnhancer' }),
    bool('end', 'Ícone depois', false, { prop: 'endEnhancer' }),
    bool('isLoading', 'Carregando'),
    bool('isSelected', 'Selecionado'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <Button
      kind={values.kind as ButtonProps['kind']}
      size={values.size as ButtonProps['size']}
      shape={values.shape as ButtonProps['shape']}
      startEnhancer={values.start ? () => <Plus size={16} /> : undefined}
      endEnhancer={values.end ? () => <ArrowRight size={16} /> : undefined}
      isLoading={values.isLoading as boolean}
      isSelected={values.isSelected as boolean}
      disabled={values.disabled as boolean}
    >
      {String(values.label)}
    </Button>
  ),
  Sample: ({ option }) => <Button kind={option as ButtonProps['kind']} size={SIZE.compact}>Salvar</Button>,
  Usage: () => (
    <Usage
      intro="Botão dispara uma ação. O tipo diz o peso dela; o texto diz o que acontece."
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'Um primário e, ao lado, um mais fraco.', node: <div className="row"><Button kind={KIND.tertiary}>Cancelar</Button><Button>Salvar</Button></div> },
          bad: { caption: 'Dois primários competem.', node: <div className="row"><Button>Cancelar</Button><Button>Salvar</Button></div> },
        },
        {
          title: 'Texto',
          good: { caption: 'Verbo e objeto.', node: <div className="row"><Button kind={KIND.dangerPrimary}>Excluir endereço</Button></div> },
          bad: { caption: 'Não diz o que será feito.', node: <div className="row"><Button kind={KIND.dangerPrimary}>Sim</Button></div> },
        },
      ]}
      tips={['Use isLoading enquanto a ação roda, para não haver dois cliques.', 'Botão só com ícone usa shape square ou circle e precisa de aria-label.']}
    />
  ),
  code: (v) =>
    example({
      from: 'button',
      imports: ['Button'],
      extraImports: [
        !!(v.start || v.end) && { key: v.start ? 'start' : 'end', text: `import { ${[v.start && 'Plus', v.end && 'ArrowRight'].filter(Boolean).join(', ')} } from 'baseui/icon'` },
      ],
      body: jsx(
        'Button',
        [
          v.kind !== 'primary' && { key: 'kind', text: `kind="${v.kind}"` },
          v.size !== 'default' && { key: 'size', text: `size="${v.size}"` },
          v.shape !== 'default' && { key: 'shape', text: `shape="${v.shape}"` },
          !!v.start && { key: 'start', text: 'startEnhancer={() => <Plus size={16} />}' },
          !!v.end && { key: 'end', text: 'endEnhancer={() => <ArrowRight size={16} />}' },
          flag('isLoading', v.isLoading),
          flag('isSelected', v.isSelected),
          flag('disabled', v.disabled),
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<ButtonProps>()([
    { name: 'kind', type: 'KIND', default: "'primary'", description: 'Peso: primary, secondary, tertiary e as versões de perigo.' },
    { name: 'size', type: 'SIZE', default: "'default'", description: 'De mini a large.' },
    { name: 'shape', type: 'SHAPE', default: "'default'", description: 'default, pill, square, circle…' },
    { name: 'startEnhancer', type: 'nó ou componente', default: '—', description: 'Antes do texto.' },
    { name: 'endEnhancer', type: 'nó ou componente', default: '—', description: 'Depois do texto.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Mostra a espera no lugar do texto.' },
    { name: 'isSelected', type: 'boolean', default: 'false', description: 'Aparência de ligado.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'onClick', type: '(evento) => void', default: '—', description: 'Ação.' },
  ]),
}
export default doc
