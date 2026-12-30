import AppLayout from '@cloudscape-design/components/app-layout'
import Button from '@cloudscape-design/components/button'
import KeyValuePairs from '@cloudscape-design/components/key-value-pairs'
import SplitPanel, { type SplitPanelProps } from '@cloudscape-design/components/split-panel'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'
import { content, Screen, Wireframe } from '../shell'

function Demo({ values }: { values: Values }) {
  const [open, setOpen] = useState(true)
  const [position, setPosition] = useState((values.position as 'bottom' | 'side') ?? 'bottom')
  return (
    <Screen>
      <AppLayout
        navigationHide
        toolsHide
        minContentWidth={200}
        content={content}
        splitPanelOpen={open}
        onSplitPanelToggle={({ detail }) => setOpen(detail.open)}
        splitPanelPreferences={{ position }}
        onSplitPanelPreferencesChange={({ detail }) => setPosition(detail.position)}
        splitPanel={
          <SplitPanel
            header={String(values.header ?? 'pedidos')}
            closeBehavior={values.closeBehavior as SplitPanelProps['closeBehavior']}
            hidePreferencesButton={values.hidePreferencesButton as boolean}
            headerDescription={values.description ? 'Fila selecionada na lista.' : undefined}
            headerActions={values.actions ? <Button>Editar</Button> : undefined}
          >
            <KeyValuePairs
              columns={2}
              items={[
                { label: 'Tipo', value: 'Padrão' },
                { label: 'Retenção', value: '4 dias' },
              ]}
            />
          </SplitPanel>
        }
      />
    </Screen>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('position', 'Posição', 'bottom', [
      ['bottom', 'Embaixo', 'Bom para tabelas largas.'],
      ['side', 'Ao lado', 'Bom para poucos atributos.'],
    ]),
    choice('closeBehavior', 'Ao fechar', 'collapse', [
      ['collapse', 'Recolhe', 'Fica uma faixa para reabrir.'],
      ['hide', 'Some', 'Quando há outro botão que o abre.'],
    ]),
    bool('description', 'Descrição', false, { prop: 'headerDescription' }),
    bool('actions', 'Ação no título', false, { prop: 'headerActions' }),
    bool('hidePreferencesButton', 'Sem botão de preferências'),
  ],
  Preview: ({ values }) => <Demo key={`${values.position}-${values.closeBehavior}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Painel recolhível dentro do App layout que mostra os <b>detalhes do item selecionado</b> sem sair da lista.
        </>
      }
      sections={[
        {
          title: 'Título',
          good: { caption: 'O identificador do item escolhido.', node: <Wireframe main="Lista de filas" side="pedidos" /> },
          bad: { caption: 'Para ajuda, o lugar é o Help panel.', node: <Wireframe main="Lista de filas" side="Ajuda sobre filas" /> },
        },
      ]}
      tips={['Ofereça as duas posições e deixe a pessoa escolher.', 'Sem seleção, o título diz que nenhum item foi escolhido.', 'Não substitui a página de detalhes.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['AppLayout', 'SplitPanel', ...(v.actions ? ['Button'] : [])],
      extraImports: [useStateImport],
      setup: ['const [open, setOpen] = useState(true)', `const [position, setPosition] = useState<'bottom' | 'side'>('${v.position}')`],
      body: [
        '<AppLayout',
        '  content={<div>Lista de filas</div>}',
        '  splitPanelOpen={open}',
        '  onSplitPanelToggle={({ detail }) => setOpen(detail.open)}',
        '  splitPanelPreferences={{ position }}',
        '  onSplitPanelPreferencesChange={({ detail }) => setPosition(detail.position)}',
        '  splitPanel={',
        '    <SplitPanel',
        '      header="pedidos"',
        on('closeBehavior', v.closeBehavior !== 'collapse', `      closeBehavior="${v.closeBehavior}"`),
        on('description', v.description, '      headerDescription="Fila selecionada na lista."'),
        on('actions', v.actions, '      headerActions={<Button>Editar</Button>}'),
        on('hidePreferencesButton', v.hidePreferencesButton, '      hidePreferencesButton'),
        '    >',
        '      Detalhes da fila.',
        '    </SplitPanel>',
        '  }',
        '/>',
      ],
    }),
  props: propTable<SplitPanelProps>()([
    { name: 'header', type: 'string', default: '—', description: 'Título do painel.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Detalhes.' },
    { name: 'closeBehavior', type: "'collapse' | 'hide'", default: "'collapse'", description: 'O que sobra ao fechar.' },
    { name: 'hidePreferencesButton', type: 'boolean', default: 'false', description: 'Esconde a escolha de posição.' },
    { name: 'headerDescription', type: 'ReactNode', default: '—', description: 'Texto sob o título.' },
    { name: 'headerActions', type: 'ReactNode', default: '—', description: 'Ações.' },
    { name: 'headerBefore', type: 'ReactNode', default: '—', description: 'Antes do título.' },
    { name: 'headerInfo', type: 'ReactNode', default: '—', description: 'Link "Info".' },
    { name: 'i18nStrings', type: 'SplitPanelProps.I18nStrings', default: '—', description: 'Textos; o I18nProvider já traz em português.' },
  ]),
}

export default doc
