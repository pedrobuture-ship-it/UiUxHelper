import { useState } from 'react'
import { Button, Switch } from 'tdesign-react'
import { Cards, Copy, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const durations = {
  Computador: [
    ['base', 200, 'Mudanças pequenas e esmaecimentos.'],
    ['moderada', 240, 'Âncora, abas, menus suspensos, clique em lista, árvore.'],
    ['lenta', 280, 'Gaveta, notificação e mensagem.'],
  ],
  Celular: [
    ['base', 100, 'Mudanças pequenas e esmaecimentos.'],
    ['moderada', 120, 'Painéis recolhíveis, balões e mensagens.'],
    ['lenta', 140, 'Seletores, menus suspensos, gavetas, abas e camadas.'],
  ],
} as const
type Platform = keyof typeof durations

const curves = [
  ['Padrão', 'cubic-bezier(.38,0,.24,1)', 'O que se move de um lugar a outro na tela.'],
  ['Saída suave (ease-out)', 'cubic-bezier(0,0,.15,1)', 'O que entra em cena.'],
  ['Entrada suave (ease-in)', 'cubic-bezier(.82,0,1,.9)', 'O que sai de cena.'],
  ['Linear', 'linear', 'Esmaecimentos simultâneos.'],
] as const

function Page() {
  const [platform, setPlatform] = useState<Platform>('Computador')
  const [on, setOn] = useState(false)
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const dot = (ms: number, curve: string) => ({ left: on ? 'calc(100% - 14px)' : '0px', transition: still ? 'none' : `left ${ms}ms ${curve}` })

  return (
    <>
      <p>
        O movimento tem três objetivos: ajudar a <b>entender</b> o que mudou, <b>focar</b> a atenção e criar{' '}
        <b>empatia</b>. O guia separa as animações pequenas (dentro de um controle) das grandes (telas e painéis).
      </p>
      <div className="row">
        <Switch value={still} onChange={(v) => setStill(Boolean(v))} />
        <span>Sem animação</span>
      </div>

      <Section title="Duração">
        <Segmented label="Plataforma" value={platform} options={Object.keys(durations) as Platform[]} onChange={setPlatform} />
        <Button variant="outline" size="small" onClick={() => setOn((v) => !v)}>
          Reproduzir
        </Button>
        <div className="stack" style={{ gap: 2 }}>
          {durations[platform].map(([name, ms]) => (
            <div key={name} className="lane">
              <Copy text={`${ms}ms`} className="bar">
                <code>{name}</code>
                <code>{ms}ms</code>
              </Copy>
              <div>
                <i style={dot(ms, curves[0][1])} />
              </div>
            </div>
          ))}
        </div>
        <Table head={['Nível', 'Uso']} rows={durations[platform].map(([name, ms, use]) => [`${name} (${ms}ms)`, use])} />
        <p>No computador os tempos são o dobro dos do celular. Fora dos três níveis, a faixa vai até 600ms (400ms no celular).</p>
      </Section>

      <Section title="Curvas">
        <p>Aqui elas rodam em 1 segundo, para dar para comparar.</p>
        <Button variant="outline" size="small" onClick={() => setOn((v) => !v)}>
          Comparar
        </Button>
        <div className="stack" style={{ gap: 2 }}>
          {curves.map(([name, value]) => (
            <div key={name} className="lane">
              <Copy text={value} className="bar">
                <code>{name}</code>
              </Copy>
              <div>
                <i style={dot(1000, value)} />
              </div>
            </div>
          ))}
        </div>
        <Table head={['Curva', 'Valor', 'Uso']} rows={curves.map(([name, value, use]) => [name, <code>{value}</code>, use])} />
      </Section>

      <Section title="Padrões de transição">
        <Cards
          items={[
            { title: 'Por eixo', text: 'No X para trocar de aba, no Y para telas empilhadas na vertical, no Z para diálogos.' },
            { title: 'Contêiner que se transforma', text: 'Um elemento cresce e vira a tela seguinte, mostrando que é o mesmo.' },
            { title: 'Esmaecimento', text: 'Para o que aparece ou some sem vir de um lugar.' },
            { title: 'Traço da marca', text: 'Uma inclinação de 8° no retorno do clique dá ideia de avanço, sem atrapalhar o uso.' },
          ]}
        />
      </Section>

      <Section title="Antes de animar">
        <Points
          items={[
            'A animação significa algo ou resolve um problema? Diminui o esforço de entender?',
            'Ela cabe nas durações acima e é percebida sem exagero?',
            'Sem ela, a informação continua clara?',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/motion' }

export default page
