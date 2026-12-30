import { useState } from 'react'
import TagEditor, { type TagEditorProps } from '@cloudscape-design/components/tag-editor'
import { line, num, jsx, propTable } from '../../code'
import { bool, range, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, on, useStateImport } from '../kit'

function Demo({ values }: { values: Values }) {
  const [tags, setTags] = useState<readonly TagEditorProps.Tag[]>([{ key: 'equipe', value: 'dados', existing: true }])
  return (
    <div className="cs-wide">
      <TagEditor
        tags={tags}
        onChange={({ detail }) => setTags(detail.tags)}
        tagLimit={values.tagLimit as number}
        loading={values.loading as boolean}
        keysRequest={values.suggestions ? () => Promise.resolve(['equipe', 'ambiente', 'custo']) : undefined}
        valuesRequest={values.suggestions ? () => Promise.resolve(['dados', 'producao', 'testes']) : undefined}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    range('tagLimit', 'Limite de tags', 50, [2, 50, 1]),
    bool('suggestions', 'Sugestões de chave e valor', true, { prop: 'keysRequest' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Um Attribute editor pronto para <b>tags de recurso</b>, com validação, sugestões e desfazer remoção. Só em telas
          de criar e editar.
        </>
      }
      sections={[
        {
          title: 'Carregamento',
          good: { caption: 'Mostra que as tags ainda estão chegando.', node: <Demo values={{ tagLimit: 50, loading: true }} /> },
          bad: { caption: 'Sugerir antes de saber o que existe confunde.', node: <Demo values={{ tagLimit: 2 }} /> },
        },
      ]}
      tips={['Se as sugestões falharem, mostre o erro.', 'Use placeholders: eles ajudam quando o rótulo sai da vista.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['TagEditor'],
      extraImports: [useStateImport, "import type { TagEditorProps } from '@cloudscape-design/components/tag-editor'"],
      setup: [line("const [tags, setTags] = useState<readonly TagEditorProps.Tag[]>([{ key: 'equipe', value: 'dados', existing: true }])"), line('')],
      body: jsx('TagEditor', [
        { text: 'tags={tags}' },
        { text: 'onChange={({ detail }) => setTags(detail.tags)}' },
        num('tagLimit', v.tagLimit, 50),
        on('loading', v.loading, 'loading'),
        on('suggestions', v.suggestions, "keysRequest={() => Promise.resolve(['equipe', 'ambiente'])}"),
        on('suggestions', v.suggestions, "valuesRequest={() => Promise.resolve(['dados', 'producao'])}"),
      ]),
    }),
  props: propTable<TagEditorProps>()([
    { name: 'tags', type: 'ReadonlyArray<{ key; value; existing; markedForRemoval }>', default: '[]', description: 'Tags atuais.' },
    { name: 'onChange', type: '({ detail: { tags, valid } }) => void', default: '—', description: 'Edição; informa se está válido.' },
    { name: 'tagLimit', type: 'number', default: '50', description: 'Máximo de tags.' },
    { name: 'keysRequest', type: '(key) => Promise<string[]>', default: '—', description: 'Sugestões de chave.' },
    { name: 'valuesRequest', type: '(key, value) => Promise<string[]>', default: '—', description: 'Sugestões de valor.' },
    { name: 'allowedCharacterPattern', type: 'string', default: '—', description: 'Expressão dos caracteres aceitos.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Tags ainda carregando.' },
  ]),
}

export default doc
