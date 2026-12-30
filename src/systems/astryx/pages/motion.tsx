import { Button } from '@astryxdesign/core/Button'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { resolve } from '../tokens'

type Duration = 'fast' | 'medium' | 'slow'
type Curve = 'standard' | 'entrance' | 'move' | 'exit'

function Page() {
  const [duration, setDuration] = useState<Duration>('medium')
  const [curve, setCurve] = useState<Curve>('entrance')
  const [away, setAway] = useState(false)

  return (
    <>
      <p>
        O movimento serve para mostrar o que mudou e de onde veio. Onde a pessoa age dezenas de vezes por minuto, como
        realce de linha em tabela, qualquer demora perceptível atrapalha.
      </p>

      <Section title="Experimente">
        <Segmented label="Duração" value={duration} options={['fast', 'medium', 'slow']} onChange={setDuration} />
        <Segmented label="Curva" value={curve} options={['standard', 'entrance', 'move', 'exit']} onChange={setCurve} />
        <p>
          <Button label="Mover" onClick={() => setAway((a) => !a)} />
        </p>
        <div style={{ position: 'relative', height: 48, maxWidth: 420, overflow: 'hidden' }}>
          <div
            className="ax-demo"
            style={{ position: 'absolute', width: 72, minHeight: 48, left: away ? 'calc(100% - 72px)' : 0, transition: `left var(--duration-${duration}) var(--ease-${curve})` }}
          >
            {resolve(`--duration-${duration}`)}
          </div>
        </div>
        <p>
          <code>{resolve(`--ease-${curve}`)}</code>
        </p>
      </Section>

      <Section title="Tokens do tema Neutral">
        <Table
          head={['Faixa', 'Mínima', 'Base', 'Máxima']}
          rows={(['fast', 'medium', 'slow'] as const).map((d) => [<code>{d}</code>, resolve(`--duration-${d}-min`), resolve(`--duration-${d}`), resolve(`--duration-${d}-max`)])}
        />
        <Table
          head={['Curva', 'Para']}
          rows={[
            [<code>--ease-standard</code>, 'Mudanças de estado'],
            [<code>--ease-entrance</code>, 'O que chega'],
            [<code>--ease-move</code>, 'O que se desloca na tela'],
            [<code>--ease-exit</code>, 'O que sai (acelera); a duração é --duration-exit'],
          ]}
        />
      </Section>

      <Section title="Ajuste pelo tema">
        <p>
          <code>motion.tempo</code> escala as durações (0,75 a 1,5) e <code>motion.character</code> define o jeito: crisp,
          standard ou expressive.
        </p>
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Anime o que muda de lugar ou de tamanho: painéis, diálogos, seções que abrem.',
            'Nem tudo precisa de animação de saída: dicas e menus podem sumir na hora.',
            'A animação nunca deve impedir o próximo clique.',
            'A direção acompanha a ação; o que sai volta por onde entrou.',
            'Respeite prefers-reduced-motion: troque o deslocamento por um esmaecer curto.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/motion' }

export default page
