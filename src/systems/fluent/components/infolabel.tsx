import { InfoLabel, type InfoLabelProps } from '@fluentui/react-components'
import { example, flag, jsx, propTable, str, text } from '../../code'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'

const sizes = [
  { value: 'small', label: 'P', hint: 'Só em telas densas. Deixe 2px de respiro de outros controles.' },
  { value: 'medium', label: 'M', hint: 'O padrão.' },
  { value: 'large', label: 'G', hint: 'Para acompanhar campos grandes.' },
]

const doc: ComponentDoc = {
  controls: [
    { type: 'text', key: 'label', prop: 'children', label: 'Rótulo', default: 'Chave Pix' },
    { type: 'text', key: 'info', label: 'Informação extra', default: 'Pode ser CPF, e-mail, telefone ou chave aleatória.', hint: 'Uma ou duas frases. Clique no (i) do resultado para ver.' },
    { type: 'choice', key: 'size', label: 'Tamanho', default: 'medium', options: sizes },
    { type: 'boolean', key: 'required', label: 'Obrigatório', default: false },
  ],

  Preview: ({ values }) => (
    <InfoLabel info={String(values.info)} size={values.size as InfoLabelProps['size']} required={values.required as boolean}>
      {String(values.label)}
    </InfoLabel>
  ),

  Usage: () => (
    <Usage
      intro={
        <>
          Um rótulo com um botão que abre <b>informação complementar</b>. Se não há o que acrescentar, use o{' '}
          <b>Label</b> comum.
        </>
      }
      sections={[
        {
          title: 'O que esconder',
          good: { caption: 'O (i) guarda um complemento.', node: <InfoLabel info="Aparece no extrato de quem recebe.">Descrição</InfoLabel> },
          bad: {
            caption: 'Informação essencial não pode ficar escondida.',
            node: <InfoLabel info="Mínimo de 8 caracteres, com um número.">Senha</InfoLabel>,
          },
        },
      ]}
      tips={[
        'O texto essencial vai sempre visível, por exemplo como dica do campo.',
        'Mais de dois ou três (i) no mesmo trecho é sinal de tela confusa.',
        'No máximo um link dentro do popover, com texto específico (nunca só "Saiba mais").',
      ]}
    />
  ),

  code: (v) =>
    example({
      imports: ['InfoLabel'],
      body: jsx(
        'InfoLabel',
        [str('info', v.info), str('size', v.size, 'medium'), flag('required', v.required)],
        [text('label', v.label)],
      ),
    }),

  props: propTable<InfoLabelProps>()([
    { name: 'info', type: 'Slot', default: '—', description: 'Conteúdo do popover.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Tamanho do rótulo e do botão.' },
    { name: 'required', type: 'boolean | Slot', default: 'false', description: 'Mostra o asterisco.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Aparência desativada.' },
    { name: 'weight', type: "'regular' | 'semibold'", default: "'regular'", description: 'Peso do texto.' },
  ]),
}

export default doc
