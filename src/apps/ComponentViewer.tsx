import { lazy, Suspense, useEffect, useId, useMemo, useState } from 'react'
import type { ComponentDoc, ComponentEntry, Control, DesignSystem, Values } from '../systems/types'

const tabs = ['Preview', 'Quando usar', 'Props'] as const

const defaults = (controls: Control[]): Values =>
  Object.fromEntries(controls.map((c) => [c.key, c.default]))

export function ComponentViewer({ system, component }: { system: DesignSystem; component: ComponentEntry }) {
  const [doc, setDoc] = useState<ComponentDoc>()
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

  if (failed) return <p className="loading">Não foi possível carregar. Recarregue a página.</p>
  if (!doc) return <p className="loading">Carregando…</p>
  return <Loaded system={system} component={component} doc={doc} />
}

function Loaded({ system, component, doc }: { system: DesignSystem; component: ComponentEntry; doc: ComponentDoc }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Preview')
  const [values, setValues] = useState(() => defaults(doc.controls))
  const [changed, setChanged] = useState<string>()
  const [dark, setDark] = useState(true)
  const [copied, setCopied] = useState(false)
  const id = useId()
  const Frame = useMemo(() => lazy(system.loadFrame), [system])

  const lines = doc.code(values)
  // A mudança pode não gerar linha: o valor padrão não precisa ser escrito.
  const omitted = changed !== undefined && !lines.some((l) => l.key === changed)

  const set = (key: string, value: string | boolean) => {
    setValues((v) => ({ ...v, [key]: value }))
    setChanged(key)
    setCopied(false)
  }

  return (
    <div className="viewer">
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
              <Suspense fallback={<p className="loading">Carregando…</p>}>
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
                  {omitted && `${changed} voltou ao padrão, então não precisa ser escrito.`}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard.writeText(lines.map((l) => l.text).join('\n')).then(() => setCopied(true))
                  }
                >
                  {copied ? 'Copiado ✓' : 'Copiar'}
                </button>
              </header>
              <pre>
                <code>
                  {lines.map((l, i) => (
                    <span
                      // O valor na chave reinicia a animação a cada mudança.
                      key={l.key && l.key === changed ? `${i}-${values[l.key]}` : i}
                      className={l.key && l.key === changed ? 'line changed' : 'line'}
                    >
                      {l.text + '\n'}
                    </span>
                  ))}
                </code>
              </pre>
            </section>
          </div>

          <form className="knobs" onSubmit={(e) => e.preventDefault()}>
            {doc.controls.map((c) => {
              if (c.type === 'variant') {
                return (
                  <fieldset key={c.key} className="knob">
                    <legend>
                      {c.label} <code>{c.key}</code>
                    </legend>
                    <Suspense fallback={null}>
                      {/* amostras sempre no tema escuro, como o resto do painel */}
                      <Frame dark>
                        <div className="swatches">
                          {c.options.map((o) => (
                            <label key={o.value} className="swatch">
                              <input
                                type="radio"
                                name={`${id}-${c.key}`}
                                aria-label={o.value}
                                checked={values[c.key] === o.value}
                                onChange={() => set(c.key, o.value)}
                              />
                              {/* inert: o clique é da opção, não do componente de amostra */}
                              <span inert>
                                <doc.Sample values={values} option={o.value} />
                              </span>
                              <small>{o.value}</small>
                            </label>
                          ))}
                        </div>
                      </Frame>
                    </Suspense>
                    <small aria-live="polite">{c.options.find((o) => o.value === values[c.key])?.hint}</small>
                  </fieldset>
                )
              }
              if (c.type === 'text') {
                return (
                  <label key={c.key} className="knob">
                    <span>{c.label}</span>
                    <input value={values[c.key] as string} onChange={(e) => set(c.key, e.target.value)} />
                  </label>
                )
              }
              if (c.type === 'boolean') {
                return (
                  <label key={c.key} className="knob">
                    <span className="row">
                      <span>
                        {c.label} <code>{c.key}</code>
                      </span>
                      <input type="checkbox" checked={values[c.key] as boolean} onChange={(e) => set(c.key, e.target.checked)} />
                    </span>
                    <small>{c.hint}</small>
                  </label>
                )
              }
              return (
                <fieldset key={c.key} className="knob">
                  <legend>
                    {c.label} <code>{c.key}</code>
                  </legend>
                  <div className="segmented">
                    {c.options.map((o) => (
                      <label key={o.value} title={o.value}>
                        <input
                          type="radio"
                          name={`${id}-${c.key}`}
                          aria-label={o.value}
                          checked={values[c.key] === o.value}
                          onChange={() => set(c.key, o.value)}
                        />
                        <span>{o.label}</span>
                      </label>
                    ))}
                  </div>
                  <small>{c.options.find((o) => o.value === values[c.key])?.hint}</small>
                </fieldset>
              )
            })}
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
          <Suspense fallback={<p className="loading">Carregando…</p>}>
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
    </div>
  )
}
