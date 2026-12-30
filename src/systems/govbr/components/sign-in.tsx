import { BrButton, type BrButtonProps } from '@govbr-ds/react-components'
import { flag, jsx, raw, str, text, propTable } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const emphasis = {
  primary: 'Quando entrar é o principal caminho da tela.',
  secondary: 'Quando há conteúdo aberto e entrar é opcional.',
  tertiary: 'Em cabeçalhos, discreto.',
}

const toProps = (v: Values): BrButtonProps => ({
  signIn: true,
  icon: 'user',
  primary: v.emphasis === 'primary',
  secondary: v.emphasis === 'secondary',
  size: v.size === 'medium' ? undefined : (v.size as BrButtonProps['size']),
  block: v.block as boolean,
  disabled: v.disabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    variant('emphasis', 'Ênfase', 'secondary', emphasis),
    txt('label', 'Texto', 'Entrar', { prop: 'children' }),
    choice('size', 'Tamanho', 'medium', [
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
    bool('block', 'Largura total'),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <BrButton {...toProps(values)}>{String(values.label)}</BrButton>,
  Sample: ({ option }) => (
    <BrButton signIn icon="user" size="small" primary={option === 'primary'} secondary={option === 'secondary'}>
      Entrar
    </BrButton>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          O botão de entrada leva à <b>autenticação</b>. No padrão oficial ele convida a entrar com a conta única do governo; aqui o texto e a marca oficiais <b>não são reproduzidos</b>, e o botão não faz nada.
        </>
      }
      sections={[
        {
          title: 'Um caminho só',
          good: { caption: 'Um botão de entrada, fácil de achar.', node: <BrButton signIn icon="user" secondary>Entrar</BrButton> },
          bad: {
            caption: 'Entrar e cadastrar com o mesmo peso confundem.',
            node: (
              <div className="row">
                <BrButton signIn icon="user" primary>Entrar</BrButton>
                <BrButton primary>Cadastrar</BrButton>
              </div>
            ),
          },
        },
      ]}
      tips={['Só use a conta do governo em sistemas autorizados a integrar com ela.', 'Explique o que a pessoa ganha ao entrar antes de exigir o login.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrButton'],
      body: jsx(
        'BrButton',
        [
          { key: 'base', text: 'signIn' },
          { key: 'base', text: 'icon="user"' },
          raw('emphasis', v.emphasis !== 'tertiary', String(v.emphasis)),
          str('size', v.size, 'medium'),
          flag('block', v.block),
          flag('disabled', v.disabled),
        ],
        [text('label', v.label)],
      ),
    }),
  props: propTable<BrButtonProps>()([
    { name: 'signIn', type: 'boolean', default: 'false', description: 'Aplica o estilo do botão de entrada.' },
    { name: 'icon', type: 'string', default: '—', description: 'Ícone antes do texto.' },
    { name: 'primary', type: 'boolean', default: 'false', description: 'Fundo cheio.' },
    { name: 'secondary', type: 'boolean', default: 'false', description: 'Contorno.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa toda a largura.' },
  ]),
}

export default doc
