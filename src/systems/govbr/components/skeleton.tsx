import { BrSkeleton, type BrSkeletonProps } from '@govbr-ds/react-components'
import { jsx, num, propTable, str } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const toProps = (v: Values): BrSkeletonProps => ({
  variant: v.variant as BrSkeletonProps['variant'],
  width: v.variant === 'circular' ? Number(v.height) : Number(v.width),
  height: Number(v.height),
})

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Forma', 'rectangular', [
      ['rectangular', 'Retângulo', 'Linhas de texto, imagens, cartões.'],
      ['circular', 'Círculo', 'Avatares e ícones.'],
    ]),
    range('width', 'Largura', 240, [40, 320, 10]),
    range('height', 'Altura', 48, [8, 160, 4]),
  ],
  Preview: ({ values }) => (
    <div style={{ width: Number(values.variant === 'circular' ? values.height : values.width) }}>
      <BrSkeleton {...toProps(values)} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Esqueleto desenha o <b>formato do que vai chegar</b> enquanto o conteúdo carrega, para a página não pular.
        </>
      }
      sections={[
        {
          title: 'Formato',
          good: {
            caption: 'Imita o cartão: foto, nome e duas linhas.',
            node: (
              <div className="stack" style={{ width: '100%' }}>
                <BrSkeleton variant="circular" width={40} height={40} />
                <BrSkeleton width="60%" height={14} />
                <BrSkeleton height={10} />
                <BrSkeleton height={10} />
              </div>
            ),
          },
          bad: {
            caption: 'Um bloco único não diz nada sobre o que vem.',
            node: (
              <div style={{ width: '100%' }}>
                <BrSkeleton height={100} />
              </div>
            ),
          },
        },
      ]}
      tips={['Para ações do usuário (salvar, enviar), use o indicador de andamento.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['BrSkeleton'],
      body: jsx('BrSkeleton', [str('variant', v.variant, 'rectangular'), num('width', v.variant === 'circular' ? v.height : v.width, undefined, 'width'), num('height', v.height)]),
    }),
  props: propTable<BrSkeletonProps>()([
    { name: 'variant', type: "'rectangular' | 'circular'", default: "'rectangular'", description: 'Forma do bloco.' },
    { name: 'width', type: 'string | number', default: "'100%'", description: 'Largura.' },
    { name: 'height', type: 'string | number', default: '—', description: 'Altura.' },
  ]),
}

export default doc
