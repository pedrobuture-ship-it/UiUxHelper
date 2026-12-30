import { lazy, Suspense, useEffect, useId, useMemo, useState, type ComponentType, type ReactNode } from 'react'
import { useContextMenu } from '../desktop/ContextMenu'
import { external, useMenus } from '../desktop/menus'
import { usePrefs } from '../desktop/prefs'
import { OverlayHost } from '../systems/overlay'
import type { CodeLine, ComponentDoc, ComponentEntry, Control, DesignSystem, PageDoc, Values } from '../systems/types'

const tabs = ['Preview', 'Quando usar', 'Props'] as const

const defaults = (controls: Control[]): Values =>
  Object.fromEntries(controls.map((c) => [c.key, c.default]))

export function ComponentViewer({ system, component }: { system: DesignSystem; component: ComponentEntry }) {
  const [doc, setDoc] = useState<ComponentDoc | PageDoc>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true
    component.load().then(
      (m) => alive && setDoc(m.default),
      () => alive && setFailed(true),
    )
    return () => {
      alive = false
    }
  }, [component])

  if (failed) return <p className="wait">Não foi possível carregar. Recarregue a página.</p>
  if (!doc) return <p className="wait">Carregando…</p>
  if ('Page' in doc) return <PageView system={system} component={component} doc={doc} />
  return <Loaded system={system} component={component} doc={doc} />
}

/** Começa no tema do site e o acompanha quando ele muda; a caixa da janela troca só aquele exemplo. */
function useThemeChoice() {
  const site = usePrefs().dark
  const [dark, setDark] = useState(site)
  useEffect(() => setDark(site), [site])
  return [dark, setDark] as const
}

function PageView({ system, component, doc }: { system: DesignSystem; component: ComponentEntry; doc: PageDoc }) {
  const [dark, setDark] = useThemeChoice()
  const Frame = useMemo(() => lazy(system.loadFrame!), [system])
  const menu = useContextMenu()
  const menus = useMenus()
  const [host, setHost] = useState<HTMLElement | null>(null)

  return (
    <OverlayHost.Provider value={host}>
    <div
      className="viewer"
      onContextMenu={(e) =>
        menu(e, menus.viewer(system, component, [
          { label: 'Tema escuro', checked: dark, run: () => setDark(!dark) },
          { label: 'Abrir página oficial ↗', run: () => external(doc.source) },
        ]))
      }
    >
      <div className="pagebar">
        <span>{component.description}</span>
        <label>
          <input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} /> Tema escuro
        </label>
        <a href={doc.source} target="_blank" rel="noreferrer">
          Página oficial ↗
        </a>
      </div>
      <div className="stage usage-tab">
        <Suspense fallback={<p className="wait">Carregando…</p>}>
          <Frame dark={dark}>
            <article className="usage page">
              <doc.Page dark={dark} />
            </article>
          </Frame>
        </Suspense>
      </div>
      <div className="overlay-host" ref={setHost} />
    </div>
    </OverlayHost.Provider>
  )
}

function Loaded({ system, component, doc }: { system: DesignSystem; component: ComponentEntry; doc: ComponentDoc }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Preview')
  const [values, setValues] = useState(() => defaults(doc.controls))
  const [changed, setChanged] = useState<string>()
  const [dark, setDark] = useThemeChoice()
  const [copied, setCopied] = useState(false)
  const id = useId()
  const [host, setHost] = useState<HTMLElement | null>(null)
  const Frame = useMemo(() => lazy(system.loadFrame!), [system])

  const lines = doc.code(values)
  const menu = useContextMenu()
  const menus = useMenus()
  const copyCode = () => navigator.clipboard.writeText(lines.map((l) => l.text).join('\n')).then(() => setCopied(true))
  // Destaca as linhas do controle mexido; se nenhuma leva a chave dele, as que não existiriam com o valor padrão.
  const control = doc.controls.find((c) => c.key === changed && c.prop !== false)
  const keyed = lines.some((l) => l.key === changed)
  const before = !keyed && control ? new Set(doc.code({ ...values, [control.key]: control.default }).map((l) => l.text)) : undefined
  const isChanged = (l: CodeLine) => (before ? !!l.text && !before.has(l.text) : !!l.key && l.key === changed)
  // A mudança pode não gerar linha: o valor padrão não precisa ser escrito.
  const omitted = lines.some(isChanged) ? undefined : control

  const set = (key: string, value: string | boolean | number) => {
    setValues((v) => ({ ...v, [key]: value }))
    setChanged(key)
    setCopied(false)
  }

  return (
    <OverlayHost.Provider value={host}>
    <div
      className="viewer"
      onContextMenu={(e) =>
        menu(e, menus.viewer(system, component, [
          { label: 'Copiar código', run: copyCode },
          { label: 'Tema escuro', checked: dark, run: () => setDark(!dark) },
        ]))
      }
    >
      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={t === tab} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
        <span className="description">{component.description}</span>
      </div>

      {tab === 'Preview' && (
        <div className="playground">
          <div className="main">
            <div className="stage">
              <Suspense fallback={<p className="wait">Carregando…</p>}>
                <Frame dark={dark}>
                  <span className="stage-label">Resultado</span>
                  <doc.Preview values={values} />
                </Frame>
              </Suspense>
            </div>

            <section className="code" aria-label="Código">
              <header>
                <strong>Código</strong>
                <span>
                  {omitted && `${omitted.label}: esse é o valor padrão, não precisa ser escrito.`}
                </span>
                <button
                  type="button"
                  onClick={copyCode}
                >
                  {copied ? 'Copiado ✓' : 'Copiar'}
                </button>
              </header>
              <pre>
                <code>
                  {lines.map((l, i) => (
                    <span
                      // O valor na chave reinicia a animação a cada mudança.
                      key={isChanged(l) ? `${i}-${values[changed!]}` : i}
                      className={isChanged(l) ? 'line changed' : 'line'}
                    >
                      {l.text + '\n'}
                    </span>
                  ))}
                </code>
              </pre>
            </section>
          </div>

          <form className="knobs" onSubmit={(e) => e.preventDefault()}>
            {doc.controls.map((c) => (
              <Knob key={c.key} control={c} name={`${id}-${c.key}`} values={values} set={set} Frame={Frame} doc={doc} />
            ))}
            <label className="knob theme">
              <span className="row">
                <span>Tema escuro</span>
                <input type="checkbox" checked={dark} onChange={(e) => setDark(e.target.checked)} />
              </span>
            </label>
          </form>
        </div>
      )}

      {tab === 'Quando usar' && (
        <div className="stage usage-tab">
          <Suspense fallback={<p className="wait">Carregando…</p>}>
            <Frame dark={dark}>
              <doc.Usage />
            </Frame>
          </Suspense>
        </div>
      )}

      {tab === 'Props' && (
        <div className="props">
          <table>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Tipo</th>
                <th>Padrão</th>
                <th>Descrição</th>
              </tr>
            </thead>
            <tbody>
              {doc.props.map((p) => (
                <tr key={p.name}>
                  <td><code>{p.name}</code></td>
                  <td><code>{p.type}</code></td>
                  <td><code>{p.default}</code></td>
                  <td>{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="overlay-host" ref={setHost} />
    </div>
    </OverlayHost.Provider>
  )
}

interface KnobProps {
  control: Control
  name: string
  values: Values
  set: (key: string, value: string | boolean | number) => void
  Frame: ComponentType<{ dark: boolean; children: ReactNode }>
  doc: ComponentDoc
}

/** Um controle do painel lateral, com o nome da prop e a explicação. */
function Knob({ control: c, name, values, set, Frame, doc }: KnobProps) {
  const site = usePrefs().dark
  const value = values[c.key]
  const prop = c.prop ?? c.key
  const title = (
    <>
      {c.label} {prop && <code>{prop}</code>}
    </>
  )
  const selected = 'options' in c ? c.options.find((o) => o.value === value)?.hint : undefined
  const hints = [selected, c.hint].filter(Boolean).map((h) => <small key={h}>{h}</small>)

  switch (c.type) {
    case 'boolean':
      return (
        <label className="knob">
          <span className="row">
            <span>{title}</span>
            <input type="checkbox" checked={value as boolean} onChange={(e) => set(c.key, e.target.checked)} />
          </span>
          {hints}
        </label>
      )
    case 'text':
      return (
        <label className="knob">
          <span>{title}</span>
          <input value={value as string} onChange={(e) => set(c.key, e.target.value)} />
          {hints}
        </label>
      )
    case 'range':
      return (
        <label className="knob">
          <span className="row">
            <span>{title}</span>
            <output>{value}</output>
          </span>
          <input type="range" min={c.min} max={c.max} step={c.step} value={value as number} onChange={(e) => set(c.key, Number(e.target.value))} />
          {hints}
        </label>
      )
    case 'select':
      return (
        <label className="knob">
          <span>{title}</span>
          <select value={value as string} onChange={(e) => set(c.key, e.target.value)}>
            {c.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label ?? o.value}
              </option>
            ))}
          </select>
          {hints}
        </label>
      )
    case 'choice':
      return (
        <fieldset className="knob">
          <legend>{title}</legend>
          <div className="segmented">
            {c.options.map((o) => (
              <label key={o.value} title={o.value}>
                <input type="radio" name={name} aria-label={o.value} checked={value === o.value} onChange={() => set(c.key, o.value)} />
                <span>{o.label ?? o.value}</span>
              </label>
            ))}
          </div>
          {hints}
        </fieldset>
      )
    case 'variant':
      return (
        <fieldset className="knob">
          <legend>{title}</legend>
          <Suspense fallback={null}>
            {/* amostras no tema do site, como o resto do painel */}
            <Frame dark={site}>
              <div className="swatches">
                {c.options.map((o) => (
                  <label key={o.value} className="swatch">
                    <input type="radio" name={name} aria-label={o.value} checked={value === o.value} onChange={() => set(c.key, o.value)} />
                    {/* inert: o clique é da opção, não do componente de amostra */}
                    <span inert>{doc.Sample && <doc.Sample values={values} option={o.value} />}</span>
                    <small>{o.label ?? o.value}</small>
                  </label>
                ))}
              </div>
            </Frame>
          </Suspense>
          {hints}
        </fieldset>
      )
  }
}
