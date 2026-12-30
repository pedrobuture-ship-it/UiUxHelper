import { brush, document as page, eye, folder, hourglass, mag, pencil, PixelLoader, wand } from '@react-spectrum/ai/loader'
import type { ComponentProps } from 'react'
import { jsx, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof PixelLoader>

// Só ícones genéricos: o pacote também traz desenhos de marcas da Adobe, que não usamos.
const icons = { pencil, brush, mag, wand, eye, hourglass, document: page, folder }

function Demo({ v }: { v: Partial<Values> }) {
  return (
    <span role="img" aria-label="Gerando">
      <PixelLoader
        key={`${v.icon}-${v.size}`}
        icon={icons[(v.icon ?? 'pencil') as keyof typeof icons]}
        size={Number(v.size ?? 42)}
        isPlaying={(v.isPlaying ?? true) as boolean}
        color={String(v.color || '') || undefined}
      />
    </span>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('icon', 'Desenho', 'pencil', [['pencil', 'Lápis'], ['brush', 'Pincel'], ['mag', 'Lupa'], ['wand', 'Varinha'], ['eye', 'Olho'], ['hourglass', 'Ampulheta'], ['document', 'Documento'], ['folder', 'Pasta']]),
    range('size', 'Tamanho (px)', 42, [14, 56, 7], { hint: 'Múltiplos de 7 caem certo na grade de pontos.' }),
    bool('isPlaying', 'Animando', true),
    choice('color', 'Cor', '', [['', 'Do texto'], ['#0f766e', 'Verde'], ['#b45309', 'Âmbar']]),
  ],
  Preview: ({ values }) => <Demo v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          PixelLoader é o <b>desenho animado em pontos</b> que indica que a IA está trabalhando. Dentro de PromptTokenField e de ResponseStatusTitle ele entra
          pela propriedade pixelLoader. Para uma espera comum, use <b>ProgressCircle</b>.
        </>
      }
      sections={[
        {
          title: 'Com texto ao lado',
          good: {
            caption: 'O desenho chama a atenção; o texto diz o que está sendo feito.',
            node: (
              <div className="row">
                <Demo v={{ size: 21, icon: 'mag' }} /> Procurando no relatório
              </div>
            ),
          },
          bad: { caption: 'Sozinho, não se sabe o que esperar nem o que está acontecendo.', node: <Demo v={{ size: 21, icon: 'mag' }} /> },
        },
      ]}
      tips={[
        'O desenho é escondido do leitor de tela: dê o aviso em texto.',
        'Com redução de movimento ligada no sistema, o desenho só pisca de leve.',
        'Sem a propriedade icon, a biblioteca usa a marca de IA da Adobe: escolha um desenho genérico no seu produto.',
      ]}
    />
  ),
  code: (v) =>
    example({
      extraImports: [{ key: 'icon', text: `import { ${v.icon === 'document' ? 'document as page' : v.icon}, PixelLoader } from '@react-spectrum/ai/loader'` }],
      body: jsx('PixelLoader', [
        { key: 'icon', text: `icon={${v.icon === 'document' ? 'page' : v.icon}}` },
        num('size', v.size),
        v.isPlaying ? false : { key: 'isPlaying', text: 'isPlaying={false}' },
        str('color', v.color, ''),
      ]),
    }),
  props: propTable<Props>()([
    { name: 'icon', type: 'Cell[] | Cell[][]', default: 'marca de IA da Adobe', description: 'Um desenho ou uma sequência, de @react-spectrum/ai/loader.' },
    { name: 'size', type: 'number', default: '—', description: 'Lado em px; prefira múltiplos de 7.' },
    { name: 'isPlaying', type: 'boolean', default: 'true', description: 'Anima ou congela.' },
    { name: 'color', type: 'string', default: "'currentColor'", description: 'Cor dos pontos.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe extra.' },
  ]),
}

export default doc
