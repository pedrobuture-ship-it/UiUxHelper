import { BrMagicButton, type BrMagicButtonProps } from '@govbr-ds/react-components'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): BrMagicButtonProps => ({
  density: v.density as BrMagicButtonProps['density'],
  icon: v.circle ? 'comment' : undefined,
  circle: v.circle as boolean,
})

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Falar com atendente', { prop: 'children' }),
    choice('density', 'Densidade', 'medium', [
      ['small', 'P'],
      ['medium', 'M'],
      ['large', 'G'],
    ]),
    bool('circle', 'Só o ícone'),
  ],
  Preview: ({ values }) => (
    <BrMagicButton {...toProps(values)} aria-label={values.circle ? String(values.label) : undefined}>
      {values.circle ? undefined : String(values.label)}
    </BrMagicButton>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          O botão mágico é o destaque de <b>uma única ação</b> do serviço, a que a pessoa mais procura: pedir ajuda, abrir o assistente. Chama atenção de propósito.
        </>
      }
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Um só na tela.', node: <BrMagicButton>Preciso de ajuda</BrMagicButton> },
          bad: {
            caption: 'Vários se anulam; use botões comuns.',
            node: (
              <div className="stack">
                <BrMagicButton density="small">Salvar</BrMagicButton>
                <BrMagicButton density="small">Imprimir</BrMagicButton>
              </div>
            ),
          },
        },
      ]}
      tips={['Não substitui o botão primário de um formulário.', 'A versão só com ícone precisa de aria-label.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrMagicButton'],
      body: jsx(
        'BrMagicButton',
        [str('density', v.density, 'medium'), flag('circle', v.circle), !!v.circle && { key: 'circle', text: 'icon="comment"' }, !!v.circle && { key: 'label', text: `aria-label=${JSON.stringify(v.label)}` }],
        v.circle ? undefined : [text('label', v.label)],
      ),
    }),
  props: propTable<BrMagicButtonProps>()([
    { name: 'density', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho do botão.' },
    { name: 'circle', type: 'boolean', default: 'false', description: 'Formato redondo, só com ícone.' },
    { name: 'icon', type: 'string', default: '—', description: 'Ícone do Font Awesome.' },
    { name: 'onClick', type: '(event) => void', default: '—', description: 'Ação ao clicar.' },
  ]),
}

export default doc
