import { CodeEditor, Language, type CodeEditorProps } from '@patternfly/react-code-editor'
import { useContext } from 'react'
import { flag, jsx, propTable } from '../../code'
import { bool, select } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { DarkContext } from '../context'
import { example, useStateImport } from '../kit'
import '../monaco'

const samples: Record<string, string> = {
  yaml: 'apiVersion: v1\nkind: Service\nmetadata:\n  name: loja-web\nspec:\n  ports:\n    - port: 80\n',
  javascript: 'export function total(itens) {\n  return itens.reduce((soma, i) => soma + i.preco, 0)\n}\n',
  python: 'def total(itens):\n    return sum(i["preco"] for i in itens)\n',
  shell: '#!/bin/sh\nset -e\necho "publicando"\n',
}

function Demo({ values }: { values: Values }) {
  const dark = useContext(DarkContext)
  return (
    <CodeEditor
      key={String(values.language)}
      code={samples[String(values.language)]}
      language={values.language as Language}
      height="220px"
      isDarkTheme={dark}
      isReadOnly={values.isReadOnly as boolean}
      isLineNumbersVisible={values.isLineNumbersVisible as boolean}
      isLanguageLabelVisible={values.isLanguageLabelVisible as boolean}
      isMinimapVisible={values.isMinimapVisible as boolean}
      isCopyEnabled={values.isCopyEnabled as boolean}
      isUploadEnabled={values.isUploadEnabled as boolean}
      isDownloadEnabled={values.isDownloadEnabled as boolean}
      copyButtonAriaLabel="Copiar o código"
      copyButtonToolTipText="Copiar"
      copyButtonSuccessTooltipText="Copiado"
      uploadButtonAriaLabel="Enviar arquivo"
      uploadButtonToolTipText="Enviar arquivo"
      downloadButtonAriaLabel="Baixar o código"
      downloadButtonToolTipText="Baixar"
      downloadFileName="exemplo"
      emptyStateTitle="Comece a editar"
      emptyStateBody="Arraste um arquivo para cá ou envie um."
      emptyStateButton="Procurar"
      emptyStateLink="Começar do zero"
    />
  )
}

const doc: ComponentDoc = {
  controls: [
    select('language', 'Linguagem', 'yaml', [['yaml', 'YAML'], ['javascript', 'JavaScript'], ['python', 'Python'], ['shell', 'Shell']]),
    bool('isLineNumbersVisible', 'Números de linha', true),
    bool('isLanguageLabelVisible', 'Nome da linguagem', true),
    bool('isCopyEnabled', 'Copiar', true),
    bool('isDownloadEnabled', 'Baixar', false),
    bool('isUploadEnabled', 'Enviar arquivo', false),
    bool('isMinimapVisible', 'Minimapa', false),
    bool('isReadOnly', 'Só leitura'),
  ],
  Preview: ({ values }) => (
    <div className="ptf-full">
      <Demo values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Code editor permite <b>ver e editar código</b> na página, com cores, números de linha e botões de copiar,
          enviar e baixar. É o Monaco (o editor do VS Code) e vem no pacote @patternfly/react-code-editor.
        </>
      }
      sections={[
        {
          title: 'Editar ou só mostrar',
          good: { caption: 'Para ler um comando curto, o Code block é mais leve.', node: <pre><code>kubectl get pods</code></pre> },
          bad: { caption: 'Um editor inteiro para uma linha que ninguém edita.', node: <Demo values={{ language: 'shell', isReadOnly: true }} /> },
        },
      ]}
      tips={['O editor é pesado: carregue só na tela que precisa dele.', 'Por padrão o @monaco-editor/react busca o editor numa CDN; para servir do seu site, use loader.config({ monaco }).']}
    />
  ),
  code: (v) =>
    example({
      imports: [],
      extraImports: [{ text: "import { CodeEditor, Language } from '@patternfly/react-code-editor'" }, useStateImport],
      setup: [{ text: "const [code, setCode] = useState('')" }, { text: '' }],
      body: jsx('CodeEditor', [
        { text: 'code={code}' },
        { text: 'onCodeChange={setCode}' },
        { key: 'language', text: `language={Language.${v.language}}` },
        { text: 'height="220px"' },
        flag('isLineNumbersVisible', v.isLineNumbersVisible),
        flag('isLanguageLabelVisible', v.isLanguageLabelVisible),
        flag('isCopyEnabled', v.isCopyEnabled),
        flag('isDownloadEnabled', v.isDownloadEnabled),
        flag('isUploadEnabled', v.isUploadEnabled),
        flag('isMinimapVisible', v.isMinimapVisible),
        flag('isReadOnly', v.isReadOnly),
      ]),
    }),
  props: propTable<CodeEditorProps>()([
    { name: 'code', type: 'string', default: "''", description: 'Conteúdo.' },
    { name: 'onCodeChange', type: '(value) => void', default: '—', description: 'A cada mudança.' },
    { name: 'language', type: 'Language', default: 'plaintext', description: 'Destaque de sintaxe.' },
    { name: 'height', type: "string | 'sizeToFit'", default: '—', description: 'Altura.' },
    { name: 'isReadOnly', type: 'boolean', default: 'false', description: 'Só leitura.' },
    { name: 'isLineNumbersVisible', type: 'boolean', default: 'true', description: 'Números de linha.' },
    { name: 'isLanguageLabelVisible', type: 'boolean', default: 'false', description: 'Nome da linguagem no topo.' },
    { name: 'isCopyEnabled', type: 'boolean', default: 'false', description: 'Botão de copiar.' },
    { name: 'isDownloadEnabled', type: 'boolean', default: 'false', description: 'Botão de baixar.' },
    { name: 'isUploadEnabled', type: 'boolean', default: 'false', description: 'Botão de enviar e arrastar arquivo.' },
    { name: 'isMinimapVisible', type: 'boolean', default: 'false', description: 'Mapa do arquivo.' },
    { name: 'isDarkTheme', type: 'boolean', default: 'false', description: 'Tema escuro do editor (não segue o da página sozinho).' },
    { name: 'customControls', type: 'ReactNode', default: '—', description: 'Botões próprios na barra.' },
    { name: 'shortcutsPopoverProps', type: 'PopoverProps', default: '—', description: 'Ajuda com os atalhos de teclado.' },
  ]),
}

export default doc
