import { Button, Toggle } from '@carbon/react'
import * as motion from '@carbon/motion'
import { useState } from 'react'
import { Copy, Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'

const durations = [
  ['fast01', 'Botão, toggle'],
  ['fast02', 'Esmaecer'],
  ['moderate01', 'Pequena expansão, curta distância'],
  ['moderate02', 'Expansão, aviso, toast'],
  ['slow01', 'Grande expansão, aviso importante'],
  ['slow02', 'Escurecer o fundo'],
].map(([name, use]) => ({ name, use, time: (motion as unknown as Record<string, string>)[name.replace(/^./, (c) => `duration${c.toUpperCase()}`)] }))

const kinds = ['standard', 'entrance', 'exit'] as const
const names = { standard: 'Padrão', entrance: 'Entrada', exit: 'Saída' }
const uses = { standard: 'Visível do começo ao fim, como ordenar linhas.', entrance: 'Aparece: modal, toast, menu.', exit: 'Vai embora de vez.' }

function Page() {
  const [on, setOn] = useState(false)
  const [style, setStyle] = useState<'productive' | 'expressive'>('productive')
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [shown, setShown] = useState(true)
  const dot = (time: string, curve: string) => ({ left: on ? 'calc(100% - 14px)' : '0px', transition: still ? 'none' : `left ${time} ${curve}` })
  const curve = (k: (typeof kinds)[number]) => motion.easings[k][style]

  return (
    <>
      <p>O movimento guia: mostra de onde algo veio, o que mudou e para onde ir. Se ninguém sente falta dele, é melhor não ter.</p>
      <Toggle id="motion-still" size="sm" labelText="Sem animação" labelA="Não" labelB="Sim" toggled={still} onToggle={setStill} />

      <Section title="Dois estilos">
        <p>
          O <b>produtivo</b> é rápido e discreto, para quando a pessoa está trabalhando. O <b>expressivo</b> é mais
          visível, para momentos importantes, como um aviso do sistema.
        </p>
      </Section>

      <Section title="Duração">
        <Button size="sm" onClick={() => setOn((v) => !v)}>Reproduzir</Button>
        <div className="stack" style={{ gap: 2 }}>
          {durations.map((d) => (
            <div key={d.name} className="lane">
              <Copy text={`$duration-${d.name.replace(/(\d)/, '-$1')}`} className="bar">
                <code>{d.name}</code>
                <code>{d.time}</code>
                <small>{d.use}</small>
              </Copy>
              <div>
                <i style={dot(d.time, curve('standard'))} />
              </div>
            </div>
          ))}
        </div>
        <p>Quanto maior a distância ou o tamanho, mais longa a animação.</p>
      </Section>

      <Section title="Curvas">
        <Segmented label="Estilo" value={style} options={[['productive', 'Produtivo'], ['expressive', 'Expressivo']]} onChange={setStyle} />
        <Button size="sm" onClick={() => setOn((v) => !v)}>Comparar</Button>
        <div className="stack" style={{ gap: 2 }}>
          {kinds.map((k) => (
            <div key={k} className="lane">
              <Copy text={curve(k)} className="bar">
                <code>{names[k]}</code>
                <small>{uses[k]}</small>
              </Copy>
              <div>
                <i style={dot('1200ms', curve(k))} />
              </div>
            </div>
          ))}
        </div>
        <p>Algo que sai mas fica por perto, como um painel lateral, usa a curva padrão, não a de saída.</p>
      </Section>

      <Section title="Entrar e sair">
        <Button size="sm" kind="tertiary" onClick={() => setShown((v) => !v)}>{shown ? 'Fechar' : 'Abrir'} o cartão</Button>
        <div className="demo" style={{ minHeight: 100 }}>
          <div
            className="info"
            style={{
              opacity: shown ? 1 : 0,
              transform: shown ? 'none' : 'translateY(16px)',
              transition: still ? 'none' : `opacity ${motion.durationModerate02} linear, transform ${motion.durationModerate02} ${motion.easings[shown ? 'entrance' : 'exit'].expressive}`,
            }}
          >
            <strong>Backup concluído</strong>
            <span>Entra freando, sai acelerando.</span>
          </div>
        </div>
      </Section>

      <Section title="Antes de animar">
        <Points
          items={[
            'Que problema o movimento resolve?',
            'A resposta à ação é imediata?',
            'Movimentos relacionados combinam entre si?',
            'Há uma versão reduzida para quem é sensível a movimento e para aparelhos fracos?',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/motion' }
export default page
