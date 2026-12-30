import { useEffect, useState } from 'react'
import CodeEditor, { type CodeEditorProps } from '@cloudscape-design/components/code-editor'
import { line, jsx, propTable, str } from '../../code'
import { bool, choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { useDark } from '../context'
import { example, on, useStateImport } from '../kit'

const samples: Record<string, string> = {
  javascript: 'export function soma(itens) {\n  return itens.reduce((total, n) => total + n, 0)\n}\n',
  json: '{\n  "fila": "pedidos",\n  "retencaoDias": 7\n}\n',
  yaml: 'fila: pedidos\nretencaoDias: 7\n',
}

/** O Ace é grande: só é baixado quando o editor aparece. */
async function loadAce() {
  const { default: ace } = await import('ace-builds')
  await Promise.all([
    import('ace-builds/src-noconflict/mode-javascript'),
    import('ace-builds/src-noconflict/mode-json'),
    import('ace-builds/src-noconflict/mode-yaml'),
    import('ace-builds/src-noconflict/theme-cloud_editor'),
    import('ace-builds/src-noconflict/theme-cloud_editor_dark'),
    import('ace-builds/src-noconflict/ext-language_tools'),
    import('ace-builds/src-noconflict/snippets/javascript'),
    import('ace-builds/src-noconflict/snippets/json'),
    import('ace-builds/src-noconflict/snippets/yaml'),
  ])
  ace.config.set('useStrictCSP', false)
  // A checagem de erros roda à parte; o Vite copia esses arquivos e devolve o endereço de cada um.
  const workers = await Promise.all([
    import('ace-builds/src-noconflict/worker-javascript?url'),
    import('ace-builds/src-noconflict/worker-json?url'),
    import('ace-builds/src-noconflict/worker-yaml?url'),
  ])
  for (const [i, mode] of ['javascript', 'json', 'yaml'].entries()) ace.config.setModuleUrl(`ace/mode/${mode}_worker`, workers[i].default)
  return ace
}

function Demo({ values }: { values: Values }) {
  const dark = useDark()
  const language = values.language as 'javascript' | 'json' | 'yaml'
  const [ace, setAce] = useState<unknown>()
  const [code, setCode] = useState<string>()
  const [preferences, setPreferences] = useState<Partial<CodeEditorProps.Preferences>>({})
  // Altura escolhida arrastando a alça do editor; o controle do painel volta a mandar quando muda.
  const [dragged, setDragged] = useState<{ from: number; height: number }>()
  const height = values.height as number
  useEffect(() => {
    let alive = true
    loadAce().then((a) => alive && setAce(() => a))
    return () => {
      alive = false
    }
  }, [])
  return (
    <div className="cs-wide">
      <CodeEditor
        ace={ace}
        language={language}
        value={code ?? samples[language]}
        onDelayedChange={({ detail }) => setCode(detail.value)}
        preferences={{ theme: dark ? 'cloud_editor_dark' : 'cloud_editor', wrapLines: values.wrap as boolean, ...preferences }}
        onPreferencesChange={({ detail }) => setPreferences(detail)}
        themes={{ light: ['cloud_editor'], dark: ['cloud_editor_dark'] }}
        editorContentHeight={dragged?.from === height ? dragged.height : height}
        onEditorContentResize={({ detail }) => setDragged({ from: height, height: detail.height })}
        loading={!ace || (values.loading as boolean)}
      />
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('language', 'Linguagem', 'javascript', [
      ['javascript', 'JavaScript'],
      ['json', 'JSON'],
      ['yaml', 'YAML'],
    ]),
    range('height', 'Altura do código', 160, [80, 320, 40], { prop: 'editorContentHeight' }),
    bool('wrap', 'Quebrar linhas', true, { prop: 'preferences' }),
    bool('loading', 'Carregando'),
  ],
  Preview: ({ values }) => <Demo key={String(values.language)} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Para <b>escrever e editar</b> código, com barra de erros e preferências. Para só mostrar um trecho, use Code view.
          O editor é o Ace, que a aplicação entrega pela prop <code>ace</code>.
        </>
      }
      sections={[
        {
          title: 'Onde colocar',
          good: { caption: 'Direto na página, com aviso de alterações não salvas.', node: <Demo values={{ language: 'json', height: 100, wrap: true }} /> },
          bad: { caption: 'Para leitura apenas, é peso demais. Não use também dentro de modais.', node: <Demo values={{ language: 'yaml', height: 60 }} /> },
        },
      ]}
      tips={['Evite muitos editores na mesma página: acima de 20 o desempenho sofre.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['CodeEditor'],
      extraImports: [useStateImport, "import ace from 'ace-builds'", `import 'ace-builds/src-noconflict/mode-${v.language}'`, "import type { CodeEditorProps } from '@cloudscape-design/components/code-editor'"],
      setup: [line("const [code, setCode] = useState('')"), line('const [preferences, setPreferences] = useState<Partial<CodeEditorProps.Preferences>>({})'), line(`const [height, setHeight] = useState(${v.height})`, 'height'), line('')],
      body: jsx('CodeEditor', [
        { text: 'ace={ace}' },
        str('language', v.language),
        { text: 'value={code}' },
        { text: 'onDelayedChange={({ detail }) => setCode(detail.value)}' },
        on('wrap', !v.wrap, 'preferences={{ ...preferences, wrapLines: false }}') || { text: 'preferences={preferences}' },
        { text: 'onPreferencesChange={({ detail }) => setPreferences(detail)}' },
        { key: 'height', text: 'editorContentHeight={height}' },
        { text: 'onEditorContentResize={({ detail }) => setHeight(detail.height)}' },
        on('loading', v.loading, 'loading'),
      ]),
    }),
  props: propTable<CodeEditorProps>()([
    { name: 'ace', type: 'object', default: '—', description: 'A biblioteca Ace.' },
    { name: 'language', type: 'string', default: '—', description: 'Linguagem do destaque.' },
    { name: 'value', type: 'string', default: '—', description: 'Código.' },
    { name: 'onDelayedChange', type: '({ detail: { value } }) => void', default: '—', description: 'Depois de uma pausa na digitação.' },
    { name: 'preferences', type: '{ theme; wrapLines }', default: '—', description: 'Escolhas da pessoa.' },
    { name: 'onPreferencesChange', type: '({ detail }) => void', default: '—', description: 'Ao salvar preferências.' },
    { name: 'themes', type: '{ light; dark }', default: '—', description: 'Temas oferecidos.' },
    { name: 'editorContentHeight', type: 'number', default: '—', description: 'Altura da área de código.' },
    { name: 'onValidate', type: '({ detail: { annotations } }) => void', default: '—', description: 'Erros encontrados.' },
    { name: 'loading', type: 'boolean', default: '—', description: 'Enquanto o editor não chega.' },
  ]),
}

export default doc
