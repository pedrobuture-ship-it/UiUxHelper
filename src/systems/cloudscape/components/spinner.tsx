import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import Spinner, { type SpinnerProps } from '@cloudscape-design/components/spinner'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

function Demo({ values }: { values: Values }) {
  return (
    <Box textAlign="center">
      <Spinner size={values.size as SpinnerProps['size']} variant={values.variant as SpinnerProps['variant']} />
      {values.text ? <Box variant="p">Carregando filas</Box> : null}
    </Box>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'large', [
      ['normal', 'Normal', 'Junto de texto.'],
      ['big', 'Grande', 'Num bloco.'],
      ['large', 'Maior', 'Numa área inteira.'],
    ]),
    choice('variant', 'Variante', 'normal', [
      ['normal', 'Normal', 'O padrão.'],
      ['disabled', 'Apagada', 'Em controles desativados.'],
      ['inverted', 'Invertida', 'Sobre fundo escuro.'],
    ]),
    bool('text', 'Texto junto', true, { prop: false }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Sinal de que algo <b>está acontecendo</b>, quando a duração é curta ou desconhecida.
        </>
      }
      sections={[
        {
          title: 'No botão',
          good: { caption: 'O botão mostra o próprio carregamento.', node: <Button loading loadingText="Salvando">Salvar</Button> },
          bad: {
            caption: 'Um giro solto ao lado não diz o que espera.',
            node: (
              <span>
                <Button>Salvar</Button> <Spinner />
              </span>
            ),
          },
        },
      ]}
      tips={['Até uns 10 segundos, Spinner; acima disso, barra de progresso ou aviso que não bloqueie.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Spinner'],
      body: [
        '<div>',
        '  <Spinner',
        on('size', v.size !== 'normal', `    size="${v.size}"`),
        on('variant', v.variant !== 'normal', `    variant="${v.variant}"`),
        '  />',
        on('text', v.text, '  <p>Carregando filas</p>'),
        '</div>',
      ],
    }),
  props: propTable<SpinnerProps>()([
    { name: 'size', type: "'normal' | 'big' | 'large'", default: "'normal'", description: 'Tamanho.' },
    { name: 'variant', type: "'normal' | 'disabled' | 'inverted'", default: "'normal'", description: 'Cor.' },
  ]),
}

export default doc
