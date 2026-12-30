import { StatusLight, type StatusLightProps } from '@react-spectrum/s2'
import { jsx, propTable, str, text } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, sizes, type Size } from '../kit'

const toProps = (v: Values): StatusLightProps => ({ variant: v.variant as StatusLightProps['variant'], size: v.size as Size })

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Texto', 'Publicado', { prop: 'children' }),
    choice('variant', 'Cor', 'positive', [['neutral', 'Neutra'], ['informative', 'Informação'], ['positive', 'Positiva'], ['notice', 'Atenção'], ['negative', 'Negativa'], ['purple', 'Roxa'], ['cyan', 'Ciano'], ['seafoam', 'Água']]),
    sizes(),
  ],
  Preview: ({ values }) => (
    <StatusLight {...toProps(values)} {...(values.label ? {} : { 'aria-label': 'Estado', role: 'status' as const })}>
      {String(values.label)}
    </StatusLight>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          StatusLight mostra um <b>estado</b> com um ponto colorido e um texto.
        </>
      }
      sections={[
        {
          title: 'O texto diz o estado',
          good: { caption: 'A cor reforça; a palavra informa.', node: <StatusLight variant="negative">Falhou</StatusLight> },
          bad: { caption: 'Quem não distingue a cor não sabe o que houve.', node: <StatusLight variant="negative">Servidor 2</StatusLight> },
        },
      ]}
      tips={['Não use cores de significado para categorias, nem o contrário.', 'O texto mantém a cor normal; só o ponto é colorido.']}
    />
  ),
  code: (v) => example({ imports: ['StatusLight'], body: jsx('StatusLight', [str('variant', v.variant, 'neutral'), str('size', v.size, 'M'), !v.label && { key: 'label', text: 'aria-label="Estado"' }, !v.label && { key: 'label', text: 'role="status"' }], [text('label', v.label)]) }),
  props: propTable<StatusLightProps>()([
    { name: 'variant', type: 'string', default: "'neutral'", description: 'Cor semântica ou de categoria.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'role', type: "'status'", default: '—', description: 'Anuncia mudanças aos leitores de tela.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Texto do estado.' },
  ]),
}

export default doc
