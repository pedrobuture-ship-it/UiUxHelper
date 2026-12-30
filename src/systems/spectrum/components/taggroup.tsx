import { Tag, TagGroup } from '@react-spectrum/s2'
import { useState } from 'react'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, useStateImport } from '../kit'

const topics = ['Fotografia', 'Ilustração', 'Vídeo', 'Tipografia', 'Cor']

function Demo({ v }: { v: Partial<Values> }) {
  const [list, setList] = useState(topics)
  return (
    <TagGroup
      label={String(v.label ?? 'Assuntos') || undefined}
      aria-label={v.label === '' ? 'Assuntos' : undefined}
      size={(v.size ?? 'M') as 'M'}
      selectionMode={(v.selectionMode ?? 'none') as 'none'}
      isEmphasized={v.isEmphasized as boolean}
      maxRows={v.maxRows ? 1 : undefined}
      onRemove={v.removable ? (keys) => setList((l) => l.filter((t) => !keys.has(t))) : undefined}
      groupActionLabel={v.action ? 'Limpar tudo' : undefined}
      onGroupAction={v.action ? () => setList([]) : undefined}
      renderEmptyState={() => 'Nenhum assunto.'}
    >
      {list.map((t) => (
        <Tag key={t} id={t}>
          {t}
        </Tag>
      ))}
    </TagGroup>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Rótulo', 'Assuntos'),
    choice('selectionMode', 'Seleção', 'none', [['none', 'Nenhuma'], ['single', 'Uma'], ['multiple', 'Várias']]),
    bool('removable', 'Removíveis', true, { prop: 'onRemove' }),
    bool('maxRows', 'Uma linha só', false, { hint: 'O resto fica atrás de um botão.' }),
    bool('action', 'Ação do grupo', false, { prop: 'groupActionLabel' }),
    bool('isEmphasized', 'Com ênfase'),
    choice('size', 'Tamanho', 'M', [['S', 'P'], ['M', 'M'], ['L', 'G']]),
  ],
  Preview: ({ values }) => (
    <div className="sp-narrow">
      <Demo key={String(values.removable) + values.selectionMode + (values.label ? 'r' : '')} v={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          TagGroup mostra <b>palavras que categorizam</b> ou filtros aplicados, com teclado, remoção e seleção.
        </>
      }
      sections={[
        {
          title: 'Tag não é botão',
          good: { caption: 'Categorias de um item, que podem ser removidas.', node: <Demo v={{ removable: true }} /> },
          bad: {
            caption: 'Ações disfarçadas de tags: use botões.',
            node: (
              <TagGroup aria-label="Ações">
                <Tag>Salvar</Tag>
                <Tag>Excluir</Tag>
              </TagGroup>
            ),
          },
        },
      ]}
      tips={['Com muitas tags, ofereça uma ação em conjunto, como limpar tudo.', 'Evite desativar um grupo grande: esconda o que não se aplica.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Tag', 'TagGroup'],
      extraImports: v.removable || v.action ? [useStateImport] : [],
      setup: v.removable || v.action ? [line("const [topics, setTopics] = useState(['Fotografia', 'Ilustração', 'Vídeo'])")] : [],
      body: jsx(
        'TagGroup',
        [
          v.label ? str('label', v.label) : { key: 'label', text: 'aria-label="Assuntos"' },
          str('selectionMode', v.selectionMode, 'none'),
          !!v.removable && line('onRemove={(keys) => setTopics((list) => list.filter((t) => !keys.has(t)))}', 'removable'),
          !!v.maxRows && { key: 'maxRows', text: 'maxRows={1}' },
          !!v.action && line('groupActionLabel="Limpar tudo"', 'action'),
          !!v.action && line('onGroupAction={() => setTopics([])}', 'action'),
          flag('isEmphasized', v.isEmphasized),
          str('size', v.size, 'M'),
        ],
        v.removable || v.action ? [line('{topics.map((t) => <Tag key={t} id={t}>{t}</Tag>)}')] : ['Fotografia', 'Ilustração', 'Vídeo'].map((t) => line(`<Tag id="${t}">${t}</Tag>`)),
      ),
    }),
  props: propTable<React.ComponentProps<typeof TagGroup>>()([
    { name: 'label', type: 'ReactNode', default: '—', description: 'Rótulo do grupo.' },
    { name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Se dá para selecionar.' },
    { name: 'onRemove', type: '(keys: Set<Key>) => void', default: '—', description: 'Liga o botão de remover.' },
    { name: 'maxRows', type: 'number', default: '—', description: 'Linhas antes de esconder o resto.' },
    { name: 'groupActionLabel', type: 'string', default: '—', description: 'Texto da ação do grupo.' },
    { name: 'onGroupAction', type: '() => void', default: '—', description: 'Chamado pela ação do grupo.' },
    { name: 'isEmphasized', type: 'boolean', default: 'false', description: 'Destaque nas selecionadas.' },
    { name: 'size', type: "'S' | 'M' | 'L'", default: "'M'", description: 'Tamanho.' },
    { name: 'isInvalid', type: 'boolean', default: 'false', description: 'Mostra erro.' },
    { name: 'errorMessage', type: 'ReactNode', default: '—', description: 'Mensagem do erro.' },
    { name: 'renderEmptyState', type: '() => ReactNode', default: '—', description: 'O que mostrar sem tags.' },
  ]),
}

export default doc
