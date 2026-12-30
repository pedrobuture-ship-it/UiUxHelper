import CollectionPreferences, { type CollectionPreferencesProps } from '@cloudscape-design/components/collection-preferences'
import { useState } from 'react'
import { propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useModalRootLoader } from '../context'
import { example, on, useStateImport } from '../kit'

const columns = [
  { id: 'name', label: 'Nome', alwaysVisible: true },
  { id: 'state', label: 'Estado' },
  { id: 'type', label: 'Tipo' },
  { id: 'cpu', label: 'CPU' },
]

function Demo({ values }: { values: Values }) {
  const [preferences, setPreferences] = useState<CollectionPreferencesProps.Preferences>({
    pageSize: 10,
    contentDisplay: columns.map((c) => ({ id: c.id, visible: true })),
  })
  const modal = useModalRootLoader()
  return (
    <CollectionPreferences
      {...modal}
      disabled={values.disabled as boolean}
      preferences={preferences}
      onConfirm={({ detail }) => setPreferences(detail)}
      pageSizePreference={values.pageSize ? { title: 'Itens por página', options: [{ value: 10, label: '10 itens' }, { value: 30, label: '30 itens' }] } : undefined}
      wrapLinesPreference={values.wrapLines ? {} : undefined}
      stripedRowsPreference={values.stripedRows ? {} : undefined}
      contentDensityPreference={values.density ? {} : undefined}
      contentDisplayPreference={values.columns ? { title: 'Colunas', options: columns } : undefined}
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    bool('pageSize', 'Itens por página', true, { prop: 'pageSizePreference' }),
    bool('columns', 'Colunas visíveis e ordem', true, { prop: 'contentDisplayPreference' }),
    bool('wrapLines', 'Quebra de linha', true, { prop: 'wrapLinesPreference' }),
    bool('stripedRows', 'Linhas alternadas', false, { prop: 'stripedRowsPreference' }),
    bool('density', 'Densidade compacta', false, { prop: 'contentDensityPreference' }),
    bool('disabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          O botão de engrenagem de uma tabela ou de cartões, onde a pessoa escolhe <b>como ver</b> a coleção.
        </>
      }
      sections={[
        {
          title: 'O que oferecer',
          good: { caption: 'Só o que muda algo nesta coleção.', node: <Demo values={{ pageSize: true, columns: true }} /> },
          bad: { caption: 'Desativado sem explicação, o botão só frustra.', node: <Demo values={{ disabled: true }} /> },
        },
      ]}
      tips={['Liste as colunas na mesma ordem em que aparecem.', 'Guarde as escolhas entre visitas.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CollectionPreferences'],
      extraImports: [useStateImport],
      setup: ['const [preferences, setPreferences] = useState<{ pageSize?: number; wrapLines?: boolean }>({ pageSize: 10 })'],
      body: [
        '<CollectionPreferences',
        '  preferences={preferences}',
        '  onConfirm={({ detail }) => setPreferences(detail)}',
        on('pageSize', v.pageSize, "  pageSizePreference={{ title: 'Itens por página', options: [{ value: 10, label: '10 itens' }, { value: 30, label: '30 itens' }] }}"),
        on('columns', v.columns, "  contentDisplayPreference={{ title: 'Colunas', options: [{ id: 'name', label: 'Nome', alwaysVisible: true }, { id: 'cpu', label: 'CPU' }] }}"),
        on('wrapLines', v.wrapLines, '  wrapLinesPreference={{}}'),
        on('stripedRows', v.stripedRows, '  stripedRowsPreference={{}}'),
        on('density', v.density, '  contentDensityPreference={{}}'),
        on('disabled', v.disabled, '  disabled'),
        '/>',
      ],
    }),
  props: propTable<CollectionPreferencesProps>()([
    { name: 'preferences', type: '{ pageSize; wrapLines; stripedRows; contentDensity; contentDisplay; … }', default: '—', description: 'Escolhas atuais.' },
    { name: 'onConfirm', type: '({ detail }) => void', default: '—', description: 'A pessoa confirmou.' },
    { name: 'onCancel', type: '() => void', default: '—', description: 'Desistiu.' },
    { name: 'pageSizePreference', type: '{ title; options }', default: '—', description: 'Itens por página.' },
    { name: 'contentDisplayPreference', type: '{ title; options }', default: '—', description: 'Colunas visíveis e ordem.' },
    { name: 'visibleContentPreference', type: '{ title; options }', default: '—', description: 'Seções visíveis.' },
    { name: 'wrapLinesPreference', type: '{ label; description }', default: '—', description: 'Quebra de linha.' },
    { name: 'stripedRowsPreference', type: '{ label; description }', default: '—', description: 'Linhas alternadas.' },
    { name: 'contentDensityPreference', type: '{ label; description }', default: '—', description: 'Densidade.' },
    { name: 'stickyColumnsPreference', type: '{ firstColumns; lastColumns }', default: '—', description: 'Colunas fixas.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativado.' },
  ]),
}

export default doc
