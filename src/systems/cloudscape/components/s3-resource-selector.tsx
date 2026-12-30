import { useState } from 'react'
import Alert from '@cloudscape-design/components/alert'
import FormField from '@cloudscape-design/components/form-field'
import S3ResourceSelector, { type S3ResourceSelectorProps } from '@cloudscape-design/components/s3-resource-selector'
import { line, propTable } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

const buckets = [{ Name: 'exemplo-relatorios', CreationDate: '2026-01-15T12:00:00Z', Region: 'sa-east-1' }]
const objects = [
  { Key: '2026', IsFolder: true },
  { Key: 'resumo.csv', Size: 48_000, LastModified: '2026-02-01T09:30:00Z' },
]

function Demo({ values }: { values: Values }) {
  const [resource, setResource] = useState<S3ResourceSelectorProps.Resource>({ uri: '' })
  return (
    <div className="cs-wide">
      <FormField label="Origem dos dados" description="Arquivo no armazenamento de objetos.">
        <S3ResourceSelector
          resource={resource}
          onChange={({ detail }) => setResource(detail.resource)}
          selectableItemsTypes={values.types === 'buckets' ? ['buckets'] : ['objects']}
          fetchBuckets={() => Promise.resolve(buckets)}
          fetchObjects={() => Promise.resolve(objects)}
          fetchVersions={() => Promise.resolve([])}
          viewHref={values.view && resource.uri ? 'https://cloudscape.design/' : undefined}
          invalid={values.invalid as boolean}
          inputPlaceholder="s3://bucket/prefixo/objeto"
          alert={values.error ? <Alert type="error">Sem permissão para listar os buckets.</Alert> : undefined}
        />
      </FormField>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('types', 'O que dá para escolher', 'objects', [
      ['objects', 'Objetos'],
      ['buckets', 'Buckets'],
    ], { prop: 'selectableItemsTypes' }),
    bool('view', 'Botão de ver', false, { prop: 'viewHref' }),
    bool('invalid', 'Inválido'),
    bool('error', 'Erro do servidor', false, { prop: 'alert' }),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Específico para <b>Amazon S3</b>: lê objetos ou escreve num prefixo de um bucket. As listas vêm de funções que a
          aplicação fornece; aqui os dados são inventados.
        </>
      }
      sections={[
        {
          title: 'Onde usar',
          good: { caption: 'Num formulário, com o erro do servidor no próprio seletor.', node: <Demo values={{ types: 'objects', error: true }} /> },
          bad: { caption: 'Não é um seletor de arquivo genérico: para isso há File upload. Também não vai em modal nem popover.', node: <Demo values={{ types: 'objects' }} /> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['S3ResourceSelector', ...(v.error ? ['Alert'] : [])],
      extraImports: [useStateImport],
      setup: ["const [resource, setResource] = useState({ uri: '' })", ''],
      body: [
        '<S3ResourceSelector',
        '  resource={resource}',
        '  onChange={({ detail }) => setResource(detail.resource)}',
        line(`  selectableItemsTypes={['${v.types}']}`, 'types'),
        "  fetchBuckets={() => Promise.resolve([{ Name: 'exemplo-relatorios' }])}",
        "  fetchObjects={() => Promise.resolve([{ Key: 'resumo.csv', Size: 48000 }])}",
        '  fetchVersions={() => Promise.resolve([])}',
        on('view', v.view, '  viewHref="https://cloudscape.design/"'),
        on('invalid', v.invalid, '  invalid'),
        on('error', v.error, '  alert={<Alert type="error">Sem permissão para listar os buckets.</Alert>}'),
        '/>',
      ],
    }),
  props: propTable<S3ResourceSelectorProps>()([
    { name: 'resource', type: '{ uri; versionId? }', default: '—', description: 'Recurso escolhido.' },
    { name: 'onChange', type: '({ detail: { resource, errorText } }) => void', default: '—', description: 'Digitação ou escolha.' },
    { name: 'fetchBuckets', type: '() => Promise<Bucket[]>', default: '—', description: 'Lista os buckets.' },
    { name: 'fetchObjects', type: '(bucket, prefix) => Promise<Object[]>', default: '—', description: 'Lista os objetos.' },
    { name: 'fetchVersions', type: '(bucket, prefix) => Promise<Version[]>', default: '—', description: 'Lista as versões.' },
    { name: 'selectableItemsTypes', type: "('buckets' | 'objects' | 'versions')[]", default: '[]', description: 'O que pode ser escolhido.' },
    { name: 'viewHref', type: 'string', default: '—', description: 'Endereço do botão de ver.' },
    { name: 'alert', type: 'ReactNode', default: '—', description: 'Erro do servidor.' },
    { name: 'invalid', type: 'boolean', default: '—', description: 'Marca de erro.' },
  ]),
}

export default doc
