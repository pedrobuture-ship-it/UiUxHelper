import { useState } from 'react'
import { Cards, Points, Range, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const curves = {
  out: ['cubic-bezier(0, 0, 0.4, 1)', 'Saída suave (ease-out)', 'Entradas e respostas a uma ação', 220],
  in: ['cubic-bezier(0.5, 0, 1, 1)', 'Entrada suave (ease-in)', 'Saídas e fechamentos', 190],
  inOut: ['cubic-bezier(0.45, 0, 0.4, 1)', 'Nas duas pontas (ease-in-out)', 'O que já está na tela e muda de lugar ou de tamanho', 300],
} as const
type Curve = keyof typeof curves

function Page() {
  const [curve, setCurve] = useState<Curve>('out')
  const [ms, setMs] = useState(220)
  const [moved, setMoved] = useState(false)

  return (
    <>
      <p>
        O movimento serve para dirigir a atenção, mostrar relações, comunicar mudanças e dar retorno. Ele é <b>intencional</b>, <b>tátil</b> (acelera e freia como
        um objeto) e <b>inclusivo</b> (respeita a preferência de quem usa).
      </p>

      <Section title="Experimente">
        <Segmented
          label="Curva"
          value={curve}
          options={[['out', 'ease-out'], ['in', 'ease-in'], ['inOut', 'ease-in-out']]}
          onChange={(c) => {
            setCurve(c)
            setMs(curves[c][3])
          }}
        />
        <Range label="Duração" value={ms} min={50} max={800} step={10} unit=" ms" onChange={setMs} />
        <div style={{ position: 'relative', height: 44, maxWidth: 320 }}>
          <span aria-hidden="true" className="sp-motion" style={{ position: 'absolute', top: 6, left: moved ? 'calc(100% - 32px)' : 0, width: 32, height: 32, borderRadius: 8, background: 'var(--colorBrandBackground)', transition: `left ${ms}ms ${curves[curve][0]}` }} />
        </div>
        <div className="chips">
          <button type="button" aria-pressed={false} onClick={() => setMoved((m) => !m)}>
            Mover
          </button>
        </div>
        <p>
          <b>{curves[curve][1]}.</b> {curves[curve][2]}. <code>{curves[curve][0]}</code>
        </p>
      </Section>

      <Section title="Duração conforme a atenção">
        <Table
          head={['Atenção', 'Duração', 'Mudanças típicas']}
          rows={[
            ['Baixa', '0 a 160 ms', 'Passar o mouse, apertar, ligar, marcar'],
            ['Média', '160 a 220 ms', 'Dicas, menus, popovers, sanfonas'],
            ['Alta', '220 a 500 ms', 'Diálogos, painéis, mudanças de leiaute'],
            ['Extra', '500 ms ou mais', 'Momentos expressivos da marca e ilustrações animadas'],
          ]}
        />
        <p>Quanto mais frequente a ação, mais curta e discreta a animação. Na interface, fique em até 500 ms.</p>
      </Section>

      <Section title="Coreografia">
        <Cards
          items={[
            { title: 'Junto', text: 'Peças que formam uma unidade se movem ao mesmo tempo, como as linhas de um menu.' },
            { title: 'Em sequência', text: 'Mostra causa e efeito: o diálogo aparece antes do conteúdo. Curta, sem travar quem quer agir.' },
            { title: 'Escalonado', text: 'Itens parecidos entram um após o outro, com intervalos pequenos.' },
          ]}
        />
      </Section>

      <Section title="Acessibilidade">
        <Points
          items={[
            'Respeite o movimento reduzido do sistema: troque posição, escala e giro por um esmaecer curto, sem perder a informação.',
            'O que começa sozinho e dura mais de 5 segundos precisa de pausa, parada ou ocultação.',
            'Nada pisca mais de três vezes por segundo, nem em vermelho vivo.',
            'Animação que repete tem limite: se algo quebrar, pare e mostre o que houve e o que fazer.',
            'O movimento nunca é o único jeito de dar uma informação.',
          ]}
        />
      </Section>

      <p>
        Os valores desta página vêm do guia: o pacote de tokens não traz movimento, e as três curvas são as mesmas que a macro <code>style()</code> usa.
      </p>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/motion/motion-fundamentals' }

export default page
