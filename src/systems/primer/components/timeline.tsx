import { Link, Timeline } from '@primer/react'
import { GitCommitIcon, GitMergeIcon, TagIcon } from '@primer/octicons-react'
import type { ComponentProps } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

type BadgeProps = ComponentProps<typeof Timeline.Badge>

const doc: ComponentDoc = {
  controls: [
    choice('variant', 'Cor do último marco', 'done', ['accent', 'success', 'attention', 'severe', 'danger', 'done']),
    bool('condensed', 'Itens compactos'),
    bool('break', 'Separador', false, { prop: false }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: 'min(360px, 100%)', textAlign: 'left' }}>
      <Timeline>
        <Timeline.Item condensed={values.condensed as boolean}>
          <Timeline.Badge><GitCommitIcon /></Timeline.Badge>
          <Timeline.Body>ana enviou <Link href="#/primer/timeline" inline>2 commits</Link></Timeline.Body>
        </Timeline.Item>
        <Timeline.Item condensed={values.condensed as boolean}>
          <Timeline.Badge><TagIcon /></Timeline.Badge>
          <Timeline.Body>bruno adicionou a etiqueta “melhoria”</Timeline.Body>
        </Timeline.Item>
        {values.break ? <Timeline.Break /> : null}
        <Timeline.Item>
          <Timeline.Badge variant={values.variant as BadgeProps['variant']}><GitMergeIcon /></Timeline.Badge>
          <Timeline.Body>carla mesclou em main</Timeline.Body>
        </Timeline.Item>
      </Timeline>
    </div>
  ),
  Usage: () => <Usage intro="A sequência de acontecimentos de uma issue ou pull request." tips={['Em ordem cronológica.', 'A cor marca os eventos que mudam o estado.']} />,
  code: (v) =>
    example({
      imports: ['Timeline'],
      extraImports: [{ text: "import { GitMergeIcon } from '@primer/octicons-react'" }],
      body: jsx('Timeline', [], [
        ...jsx('Timeline.Item', [flag('condensed', v.condensed)], [
          line(`<Timeline.Badge${v.variant ? ` variant="${v.variant}"` : ''}><GitMergeIcon /></Timeline.Badge>`, 'variant'),
          line('<Timeline.Body>carla mesclou em main</Timeline.Body>'),
        ]),
        ...(v.break ? [line('<Timeline.Break />', 'break')] : []),
      ]),
    }),
  props: propTable<BadgeProps & ComponentProps<typeof Timeline.Item>>()([
    { name: 'variant', type: "'accent' | 'success' | 'attention' | 'danger' | 'done' | …", default: '—', description: 'Cor (em Badge).' },
    { name: 'condensed', type: 'boolean', default: '—', description: 'Menos altura (em Item).' },
  ]),
}
export default doc
