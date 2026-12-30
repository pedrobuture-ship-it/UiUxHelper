import { Button } from '@astryxdesign/core/Button'
import { InternationalizationProvider } from '@astryxdesign/core/i18n'
import { LayerProvider, type LayerProviderProps } from '@astryxdesign/core/Layer'
import ptBR from '@astryxdesign/core/locales/pt-BR.generated.js'
import { Theme, useTheme } from '@astryxdesign/core/theme'
import { useToast } from '@astryxdesign/core/Toast'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { useEffect, useRef, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { line, propTable, raw } from '../../code'
import { choice, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

function Trigger() {
  const toast = useToast()
  return <Button label="Mostrar aviso" onClick={() => toast({ body: 'Alterações salvas.' })} />
}

/*
 * Um LayerProvider dentro de outro mantém a configuração de avisos do de fora (o deste quadro). Para os
 * controles valerem, o exemplo é montado numa raiz separada do React, como se fosse uma aplicação nova.
 */
function OwnRoot({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null)
  const root = useRef<Root>(null)
  const { mode } = useTheme()
  useEffect(() => {
    const element = host.current!.appendChild(document.createElement('div'))
    const created = createRoot(element)
    root.current = created
    return () => {
      root.current = null
      // Desmontar durante o desmonte de outra raiz não é permitido: fica para depois.
      setTimeout(() => {
        created.unmount()
        element.remove()
      })
    }
  }, [])
  useEffect(() => {
    root.current?.render(
      <Theme theme={neutralTheme} mode={mode}>
        <InternationalizationProvider locale="pt-BR" messages={{ 'pt-BR': ptBR }}>
          {children}
        </InternationalizationProvider>
      </Theme>,
    )
  })
  return <div ref={host} />
}

const toast = (v: Values) => ({ position: v.position as 'bottomEnd', maxVisible: Number(v.maxVisible) })

const doc: ComponentDoc = {
  controls: [
    choice('position', 'Canto dos avisos', 'bottomEnd', [['topStart', 'Acima, começo'], ['topEnd', 'Acima, fim'], ['bottomStart', 'Abaixo, começo'], ['bottomEnd', 'Abaixo, fim']]),
    range('maxVisible', 'Avisos visíveis', 5, [1, 5, 1]),
  ],
  Preview: ({ values }) => (
    <OwnRoot key={`${values.position} ${values.maxVisible}`}>
      <LayerProvider toast={toast(values)}>
        <Trigger />
      </LayerProvider>
    </OwnRoot>
  ),
  Usage: () => (
    <Usage
      intro={<>LayerProvider é o <b>provedor das camadas</b> (avisos, popovers, dicas): define onde os avisos aparecem, quantos ao mesmo tempo e as margens da tela já ocupadas.</>}
      tips={[
        'Coloque uma vez, perto da raiz.',
        'Aninhar outro não muda os avisos: a configuração do primeiro continua.',
        'Uma barra fixa sobre a tela é declarada uma vez em inset, para as camadas não ficarem atrás dela.',
        'Para popovers e dicas do dia a dia, use Popover, HoverCard e Tooltip.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['LayerProvider'],
      body: [
        raw('toast', true, `<LayerProvider toast={{ position: '${v.position}', maxVisible: ${v.maxVisible} }}>`) || line(''),
        line('  <App />'),
        line('</LayerProvider>'),
      ],
      extraImports: ["import { App } from './App'"],
    }),
  props: propTable<LayerProviderProps>()([
    { name: 'toast', type: '{ position?, maxVisible?, inset? }', default: "bottomEnd, 5", description: 'Canto, quantidade e margem dos avisos.' },
    { name: 'inset', type: 'LayerInset', default: '—', description: 'Barras fixas sobre a tela: blockStart, blockEnd, inlineStart, inlineEnd.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'A aplicação.' },
  ]),
}

export default doc
