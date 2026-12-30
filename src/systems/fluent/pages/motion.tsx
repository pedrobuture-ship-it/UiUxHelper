import { Button, Switch, tokens, webLightTheme, type Theme } from '@fluentui/react-components'
import { useState } from 'react'
import { Cards, Copy, Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

const durations = ['UltraFast', 'Faster', 'Fast', 'Normal', 'Gentle', 'Slow', 'Slower', 'UltraSlow'].map((d) => `duration${d}` as keyof Theme)
const curves = ['Linear', 'EasyEase', 'EasyEaseMax', 'DecelerateMin', 'DecelerateMid', 'DecelerateMax', 'AccelerateMin', 'AccelerateMid', 'AccelerateMax'].map((c) => `curve${c}` as keyof Theme)

/** Desenho de um cubic-bezier: tempo na horizontal, progresso na vertical. */
function Curve({ value }: { value: string }) {
  const [x1, y1, x2, y2] = value.slice(13, -1).split(',').map(Number)
  return (
    <svg width="34" height="34" viewBox="-2 -2 38 38" aria-hidden>
      <path d={`M0 34 C ${x1 * 34} ${34 - y1 * 34}, ${x2 * 34} ${34 - y2 * 34}, 34 0`} fill="none" stroke={tokens.colorBrandStroke1} strokeWidth="2" />
    </svg>
  )
}

function Page() {
  const [on, setOn] = useState(false)
  const [duration, setDuration] = useState<'durationNormal' | 'durationUltraSlow' | 'slowest'>('durationUltraSlow')
  const [shown, setShown] = useState(true)
  const [stagger, setStagger] = useState(true)
  const [round, setRound] = useState(0)
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  const time = duration === 'slowest' ? '1500ms' : tokens[duration]
  const dot = (d: string, curve: string) => ({ left: on ? 'calc(100% - 14px)' : '0px', transition: still ? 'none' : `left ${d} ${curve}` })

  return (
    <>
      <p>
        O movimento precisa ter função: indicar o próximo passo, mostrar o que mudou ou comemorar algo. Deve parecer
        natural, seguir o mesmo padrão em todo o produto e, de quebra, agradar.
      </p>
      <Switch checked={still} onChange={(_, d) => setStill(d.checked)} label="Sem animação" />

      <Section title="Duração">
        <p>Quanto maior o elemento e a distância, mais tempo. Clique no nome para copiar o token.</p>
        <Button onClick={() => setOn((v) => !v)}>Reproduzir</Button>
        <div className="stack" style={{ gap: 2 }}>
          {durations.map((name) => (
            <div key={name} className="lane">
              <Copy text={`tokens.${name}`} className="bar">
                <code>{name}</code>
                <code>{String(webLightTheme[name])}</code>
              </Copy>
              <div>
                <i style={dot(tokens[name] as string, tokens.curveEasyEase)} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Curvas">
        <p>
          <b>Linear</b> tem velocidade constante e parece artificial: guarde para rotações. <b>Decelerate</b> começa rápido
          e freia (bom para entrar). <b>Accelerate</b> começa devagar e dispara (bom para sair). <b>EasyEase</b> suaviza as
          duas pontas.
        </p>
        <div className="options">
          <Segmented label="Duração da demonstração" value={duration} options={[['durationNormal', '200ms'], ['durationUltraSlow', '500ms'], ['slowest', '1500ms']]} onChange={setDuration} />
          <Button onClick={() => setOn((v) => !v)}>Comparar</Button>
        </div>
        <div className="stack" style={{ gap: 2 }}>
          {curves.map((name) => (
            <div key={name} className="lane">
              <Copy text={`tokens.${name}`} className="bar">
                <Curve value={String(webLightTheme[name])} />
                <code>{name.slice(5)}</code>
              </Copy>
              <div>
                <i style={dot(time, tokens[name] as string)} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Entrar e sair">
        <Button onClick={() => setShown((v) => !v)}>{shown ? 'Fechar' : 'Abrir'} o cartão</Button>
        <div className="demo" style={{ minHeight: 100 }}>
          <div
            className="info"
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? 'none' : 'translateY(16px)',
              transition: still ? 'none' : `opacity ${tokens.durationGentle} linear, transform ${tokens.durationGentle} ${shown ? tokens.curveDecelerateMid : tokens.curveAccelerateMid}`,
            }}
          >
            <strong>Orçamento aprovado</strong>
            <span>Entra freando, sai acelerando.</span>
          </div>
        </div>
      </Section>

      <Section title="Coreografia">
        <div className="options">
          <Switch checked={stagger} onChange={(_, d) => setStagger(d.checked)} label="Escalonado" />
          <Button onClick={() => setRound((r) => r + 1)}>Recarregar lista</Button>
        </div>
        <div key={round} className="stack" style={{ gap: 4 }}>
          {['Formatação', 'Limpeza', 'Troca de tela', 'Backup', 'Rede'].map((item, i) => (
            <div key={item} className={still ? 'info' : 'info enter'} style={{ animationDelay: stagger ? `${i * 60}ms` : '0ms' }}>
              {item}
            </div>
          ))}
        </div>
        <p>Escalonar com atrasos curtos suaviza grupos grandes e guia o olhar. O que é mais importante se move mais e por mais tempo.</p>
      </Section>

      <Section title="Padrões de transição">
        <Cards
          items={[
            { title: 'Entrar e sair', text: 'Menus, diálogos e tudo que aparece ou some.' },
            { title: 'Elevação', text: 'Mudança de profundidade: botões, arrastar e soltar, janelas.' },
            { title: 'Entre páginas', text: 'Um esmaecer rápido. Deslizar blocos grandes desorienta.' },
            { title: 'Transformar o contêiner', text: 'Redimensionar ou mover uma área, como em layouts responsivos.' },
          ]}
        />
      </Section>

      <Section title="Acessibilidade">
        <Points
          items={[
            'Ofereça uma opção sem movimento.',
            'Durações curtas e movimento natural; nada de piscar ou sacudir.',
            'Mova só o que está em foco, e passe a informação também por outros meios, como regiões aria-live.',
          ]}
        />
        <p>
          <small>A página oficial não informa durações nem curvas em texto: os valores daqui vêm dos tokens do pacote.</small>
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://fluent2.microsoft.design/motion' }
export default page
