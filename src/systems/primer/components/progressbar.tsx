import { ProgressBar } from '@primer/react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, num, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type Props = ComponentProps<typeof ProgressBar>

const doc: ComponentDoc = {
  controls: [
    range('progress', 'Progresso', 60, [0, 100, 5]),
    choice('barSize', 'Espessura', 'default', [['small', 'Fina'], ['default', 'Padrão'], ['large', 'Grossa']]),
    bool('animated', 'Animada'),
    bool('segments', 'Vários trechos', false, { prop: false }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(320px, 100%)' }}>
      {values.segments ? (
        <ProgressBar barSize={values.barSize as Props['barSize']} animated={values.animated as boolean}>
          <ProgressBar.Item aria-label="TypeScript" bg="accent.emphasis" progress={Number(values.progress)} />
          <ProgressBar.Item aria-label="CSS" bg="done.emphasis" progress={(100 - Number(values.progress)) / 2} />
        </ProgressBar>
      ) : (
        <ProgressBar aria-label="Envio do arquivo" progress={Number(values.progress)} barSize={values.barSize as Props['barSize']} animated={values.animated as boolean} />
      )}
    </div>
  ),
  Usage: () => <Usage intro="Quanto de uma tarefa já foi feito, ou como um total se divide." tips={['Use quando der para medir; senão, Spinner.', 'Mostre também o número quando ele importar.']} />,
  code: (v) =>
    example({
      imports: ['ProgressBar'],
      body: v.segments
        ? jsx('ProgressBar', [str('barSize', v.barSize, 'default'), flag('animated', v.animated)], [
            line(`<ProgressBar.Item aria-label="TypeScript" bg="accent.emphasis" progress={${v.progress}} />`, 'progress'),
            line('<ProgressBar.Item aria-label="CSS" bg="done.emphasis" progress={20} />', 'segments'),
          ])
        : jsx('ProgressBar', [{ text: 'aria-label="Envio do arquivo"' }, num('progress', v.progress, 0), str('barSize', v.barSize, 'default'), flag('animated', v.animated)]),
    }),
  props: propTable<Props>()([
    { name: 'progress', type: 'number', default: '0', description: 'Porcentagem.' },
    { name: 'barSize', type: "'small' | 'default' | 'large'", default: "'default'", description: 'Altura.' },
    { name: 'bg', type: 'string', default: "'success.emphasis'", description: 'Cor por token.' },
    { name: 'animated', type: 'boolean', default: '—', description: 'Brilho em movimento.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Na linha do texto.' },
  ]),
}
export default doc
