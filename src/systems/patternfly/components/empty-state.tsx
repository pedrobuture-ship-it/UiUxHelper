import { Button, EmptyState, EmptyStateActions, EmptyStateBody, EmptyStateFooter, EmptyStateVariant, Spinner, type EmptyStateProps } from '@patternfly/react-core'
import { CubesIcon, SearchIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example, icons, lines } from '../kit'

const Loading = () => <Spinner aria-label="Carregando" />

function Demo({ values }: { values: Values }) {
  const status = values.status && values.status !== 'none' ? (values.status as EmptyStateProps['status']) : undefined
  return (
    <div className="ptf-full">
      <EmptyState
        titleText={String(values.title)}
        headingLevel="h3"
        variant={values.size as EmptyStateProps['variant']}
        status={status}
        icon={status ? undefined : values.icon === 'none' ? undefined : values.icon === 'search' ? SearchIcon : values.icon === 'loading' ? Loading : CubesIcon}
      >
        <EmptyStateBody>{String(values.body)}</EmptyStateBody>
        {!!values.actions && (
          <EmptyStateFooter>
            <EmptyStateActions>
              <Button>{String(values.action ?? 'Criar projeto')}</Button>
            </EmptyStateActions>
            {!!values.secondary && (
              <EmptyStateActions>
                <Button variant="link">Saber mais</Button>
              </EmptyStateActions>
            )}
          </EmptyStateFooter>
        )}
      </EmptyState>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('title', 'Título', 'Nenhum projeto ainda', { prop: 'titleText' }),
    txt('body', 'Texto', 'Crie um projeto para acompanhar as implantações da equipe.'),
    choice('size', 'Tamanho', 'sm', [['xs', 'PP'], ['sm', 'P'], ['lg', 'G'], ['xl', 'GG']], { prop: 'variant' }),
    choice('icon', 'Ícone', 'cubes', [['cubes', 'Objetos'], ['search', 'Busca'], ['loading', 'Carregando'], ['none', 'Nenhum']], { prop: 'icon' }),
    choice('status', 'Estado', 'none', [['none', 'Nenhum'], ['success', 'Sucesso'], ['warning', 'Atenção'], ['danger', 'Perigo']], { prop: 'status', hint: 'O estado escolhe o ícone.' }),
    bool('actions', 'Ação principal', true),
    bool('secondary', 'Ação secundária', true),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Ocupa o lugar do conteúdo quando <b>não há o que mostrar</b> e diz o que fazer em seguida.
        </>
      }
      sections={[
        {
          title: 'Próximo passo',
          good: { caption: 'Explica o benefício e oferece a ação.', node: <Demo values={{ title: 'Nenhum projeto ainda', body: 'Projetos reúnem implantações e registros.', size: 'xs', actions: true, icon: 'cubes' }} /> },
          bad: { caption: '“Sem dados” não orienta.', node: <Demo values={{ title: 'Sem dados', body: '', size: 'xs', icon: 'none' }} /> },
        },
      ]}
      tips={['Na primeira visita a um recurso, use o tamanho maior.', 'Numa página inteira vazia, não mostre busca nem filtros: não há o que filtrar.', 'Tom calmo, sem exclamações.']}
    />
  ),
  code: (v) => {
    const status = v.status !== 'none'
    const icon = status || v.icon === 'none' ? '' : v.icon === 'search' ? 'SearchIcon' : v.icon === 'loading' ? 'Loading' : 'CubesIcon'
    return [
      ...example({
        imports: ['EmptyState', 'EmptyStateBody', 'EmptyStateVariant', ...(v.actions ? ['Button', 'EmptyStateFooter', 'EmptyStateActions'] : []), ...(icon === 'Loading' ? ['Spinner'] : [])],
        extraImports: [icons(icon !== 'Loading' && icon)],
        body: lines(
          ['<EmptyState', 'title'],
          [`  titleText=${attr(v.title)}`, 'title'],
          '  headingLevel="h2"',
          [`  variant={EmptyStateVariant.${v.size}}`, 'size'],
          status && [`  status="${v.status}"`, 'status'],
          !!icon && [`  icon={${icon}}`, 'icon'],
          '>',
          [`  <EmptyStateBody>{${JSON.stringify(String(v.body))}}</EmptyStateBody>`, 'body'],
          !!v.actions && ['  <EmptyStateFooter>', 'actions'],
          !!v.actions && '    <EmptyStateActions>',
          !!v.actions && '      <Button>Criar projeto</Button>',
          !!v.actions && '    </EmptyStateActions>',
          !!v.actions && !!v.secondary && ['    <EmptyStateActions>', 'secondary'],
          !!v.actions && !!v.secondary && '      <Button variant="link">Saber mais</Button>',
          !!v.actions && !!v.secondary && '    </EmptyStateActions>',
          !!v.actions && '  </EmptyStateFooter>',
          '</EmptyState>',
        ),
      }),
      ...(icon === 'Loading' ? lines('', 'function Loading() {', '  return <Spinner aria-label="Carregando" />', '}') : []),
    ]
  },
  props: propTable<EmptyStateProps>()([
    { name: 'titleText', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'headingLevel', type: "'h1' … 'h6'", default: "'h5'", description: 'Nível do título.' },
    { name: 'variant', type: "'xs' | 'sm' | 'lg' | 'xl' | 'full'", default: "'full'", description: 'Tamanho.' },
    { name: 'icon', type: 'React.ComponentType', default: '—', description: 'Ícone acima do título.' },
    { name: 'status', type: "'danger' | 'warning' | 'success' | 'info' | 'custom'", default: '—', description: 'Ícone e cor de estado.' },
    { name: 'isFullHeight', type: 'boolean', default: 'false', description: 'Centraliza na altura toda.' },
  ]),
}

export default doc
