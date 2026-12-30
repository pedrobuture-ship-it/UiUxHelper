import { Spinner, type SpinnerProps } from '@astryxdesign/core/Spinner'
import { jsx, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'lg', [['sm', 'P'], ['md', 'M'], ['lg', 'G'], ['xl', 'XG']]),
    choice('shade', 'Tom', 'default', [['default', 'Padrão'], ['subtle', 'Discreto'], ['onMedia', 'Sobre imagem'], ['inherit', 'Herdado']]),
    txt('label', 'Texto', 'Carregando pedidos'),
  ],
  Preview: ({ values }) => (
    <div style={values.shade === 'onMedia' ? { background: '#24354f', padding: 24, borderRadius: 8 } : undefined}>
      <Spinner size={values.size as SpinnerProps['size']} shade={values.shade as SpinnerProps['shade']} label={String(values.label) || undefined} aria-label={values.label ? undefined : 'Carregando'} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Spinner indica <b>espera sem prazo conhecido</b>: buscando dados, enviando um formulário.</>}
      sections={[
        {
          title: 'Um por tela',
          good: { caption: 'Um só representa o carregamento.', node: <Spinner label="Carregando" /> },
          bad: { caption: 'Vários girando ao mesmo tempo distraem.', node: <div className="row"><Spinner /><Spinner /><Spinner /></div> },
        },
      ]}
      tips={['Diga o que está carregando, no label ou no aria-label.', 'Conteúdo com formato conhecido pede Skeleton.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Spinner'],
      body: jsx('Spinner', [str('size', v.size, 'md'), str('shade', v.shade, 'default'), str('label', v.label, ''), v.label ? false : str('aria-label', 'Carregando')]),
    }),
  props: propTable<SpinnerProps>()([
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: '10, 14, 18 ou 28 px.' },
    { name: 'shade', type: "'default' | 'onMedia' | 'subtle' | 'inherit'", default: "'default'", description: 'Tom para o fundo.' },
    { name: 'label', type: 'ReactNode', default: '—', description: 'Texto abaixo.' },
    { name: 'aria-label', type: 'string', default: "'Loading'", description: 'Nome sem texto visível.' },
  ]),
}

export default doc
