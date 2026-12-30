import Icon, { type IconProps } from '@cloudscape-design/components/icon'
import { propTable } from '../../code'
import { bool, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on } from '../kit'

const names: IconProps.Name[] = ['settings', 'envelope', 'search', 'notification', 'user-profile', 'folder', 'file', 'download', 'upload', 'edit', 'copy', 'refresh', 'status-positive', 'status-warning', 'status-negative', 'status-info', 'external', 'angle-right', 'gen-ai', 'security']

const custom = (
  <svg viewBox="0 0 16 16" focusable="false" aria-hidden="true">
    <path d="M8 1 15 8 8 15 1 8Z" />
  </svg>
)

function Demo({ values }: { values: Values }) {
  return (
    <Icon
      name={values.custom ? undefined : (values.name as IconProps.Name)}
      svg={values.custom ? custom : undefined}
      size={values.size as IconProps['size']}
      variant={values.variant as IconProps['variant']}
      ariaLabel={values.label ? 'Ícone de exemplo' : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    select('name', 'Ícone', 'settings', names.map((n) => [n, n])),
    select('size', 'Tamanho', 'large', [['x-small', 'x-small'], ['small', 'small'], ['normal', 'normal'], ['medium', 'medium'], ['big', 'big'], ['large', 'large']]),
    select('variant', 'Cor', 'normal', [['normal', 'normal'], ['link', 'link'], ['subtle', 'subtle'], ['disabled', 'disabled'], ['error', 'error'], ['warning', 'warning'], ['success', 'success'], ['info', 'info']]),
    bool('custom', 'Desenho próprio', false, { prop: 'svg' }),
    bool('label', 'Com nome para leitor de tela', false, { prop: 'ariaLabel' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Os ícones embutidos, nos <b>tamanhos e cores</b> do sistema. Servem para reforçar o sentido de uma ação ou de um
          estado, não para enfeitar.
        </>
      }
      sections={[
        {
          title: 'Significado',
          good: {
            caption: 'Ícone junto do texto que ele reforça.',
            node: (
              <span>
                <Icon name="download" /> Baixar relatório
              </span>
            ),
          },
          bad: {
            caption: 'Um ícone ambíguo sozinho.',
            node: <Icon name="angle-right" size="large" />,
          },
        },
      ]}
      tips={['Ícone que carrega informação precisa de `ariaLabel`; o decorativo, não.', 'Use cada ícone sempre com o mesmo sentido.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Icon'],
      body: [
        '<Icon',
        v.custom
          ? { key: 'custom', text: '  svg={<svg viewBox="0 0 16 16" focusable="false" aria-hidden="true"><path d="M8 1 15 8 8 15 1 8Z" /></svg>}' }
          : { key: 'name', text: `  name="${v.name}"` },
        on('size', v.size !== 'normal', `  size="${v.size}"`),
        on('variant', v.variant !== 'normal', `  variant="${v.variant}"`),
        on('label', v.label, '  ariaLabel="Ícone de exemplo"'),
        '/>',
      ],
    }),
  props: propTable<IconProps>()([
    { name: 'name', type: 'IconProps.Name', default: '—', description: 'Ícone embutido.' },
    { name: 'svg', type: 'ReactNode', default: '—', description: 'Desenho próprio.' },
    { name: 'url', type: 'string', default: '—', description: 'Imagem como ícone.' },
    { name: 'size', type: "'x-small' | 'small' | 'normal' | 'medium' | 'big' | 'large' | 'inherit'", default: "'normal'", description: 'Tamanho.' },
    { name: 'variant', type: "'normal' | 'link' | 'subtle' | 'disabled' | 'error' | 'warning' | 'success' | 'info' | 'inverted'", default: "'normal'", description: 'Cor.' },
    { name: 'ariaLabel', type: 'string', default: '—', description: 'Nome para leitor de tela.' },
  ]),
}

export default doc
