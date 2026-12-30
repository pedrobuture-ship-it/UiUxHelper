import { Icon, type IconComponentProps } from '@patternfly/react-core'
import { CogIcon } from '@patternfly/react-icons'
import { jsx, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

function Demo({ values }: { values: Values }) {
  const status = values.status && values.status !== 'none' ? (values.status as IconComponentProps['status']) : undefined
  return (
    <Icon size={(values.size ?? 'xl') as IconComponentProps['size']} status={status} isInline={values.isInline as boolean} isInProgress={values.isInProgress as boolean} defaultProgressArialabel="Carregando">
      <CogIcon />
    </Icon>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('size', 'Tamanho', 'xl', [['sm', 'P'], ['md', 'M'], ['lg', 'G'], ['xl', 'GG'], ['2xl', '2XG'], ['3xl', '3XG']], { prop: 'size' }),
    choice('status', 'Estado', 'none', [['none', 'Nenhum'], ['success', 'Sucesso'], ['warning', 'Atenção'], ['danger', 'Perigo'], ['info', 'Informação'], ['custom', 'Próprio']], { prop: 'status' }),
    bool('isInline', 'Na linha do texto', false, { prop: 'isInline' }),
    bool('isInProgress', 'Carregando', false, { prop: 'isInProgress' }),
  ],
  Preview: ({ values }) => (values.isInline ? <span>Abra as <Demo values={values} /> configurações</span> : <Demo values={values} />),
  Usage: () => (
    <Usage
      intro={
        <>
          Envolve um ícone para dar a ele <b>tamanho, cor de estado e indicação de carregamento</b> padronizados.
        </>
      }
      sections={[
        {
          title: 'Junto do texto',
          good: { caption: 'Em linha, o ícone acompanha o tamanho da frase.', node: <span>Abra as <Demo values={{ size: 'md', isInline: true }} /> configurações</span> },
          bad: { caption: 'Um ícone gigante no meio da frase quebra a leitura.', node: <span>Abra as <Demo values={{ size: '3xl' }} /> configurações</span> },
        },
      ]}
      tips={['Ícone sozinho num botão precisa de aria-label no botão.', 'Estado nunca só pela cor: acompanhe de texto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Icon'],
      extraImports: [icons('CogIcon')],
      body: jsx(
        'Icon',
        [
          { text: `size="${v.size}"`, key: 'size' },
          v.status !== 'none' && { text: `status="${v.status}"`, key: 'status' },
          !!v.isInline && { text: 'isInline', key: 'isInline' },
          !!v.isInProgress && { text: 'isInProgress', key: 'isInProgress' },
        ],
        [{ text: '<CogIcon />' }],
      ),
    }),
  props: propTable<IconComponentProps>()([
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'headingSm' … 'bodyLg'", default: '—', description: 'Tamanho do ícone e da caixa.' },
    { name: 'iconSize', type: 'IconSize', default: '—', description: 'Tamanho só do desenho.' },
    { name: 'status', type: "'success' | 'warning' | 'danger' | 'info' | 'custom'", default: '—', description: 'Cor de estado.' },
    { name: 'isInline', type: 'boolean', default: 'false', description: 'Acompanha o texto.' },
    { name: 'isInProgress', type: 'boolean', default: 'false', description: 'Troca por um indicador girando.' },
  ]),
}

export default doc
