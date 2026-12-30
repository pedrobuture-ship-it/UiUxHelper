import { Button, Card, Progress, Skeleton, Spin } from 'antd'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [seconds, setSeconds] = useState(2)
  const [percent, setPercent] = useState(30)

  return (
    <>
      <p>
        Quando algo passa de uns <b>2 segundos</b>, avise na hora. Se demora muito, ofereça cancelar.
      </p>

      <Section title="Pelo tempo de espera">
        <Range label="Espera prevista" value={seconds} min={0} max={30} unit=" s" onChange={setSeconds} />
        <Card size="small" style={{ maxWidth: 360 }}>
          {seconds <= 2 ? (
            <Spin size="small" />
          ) : seconds <= 10 ? (
            <Skeleton active />
          ) : (
            <>
              <p>Importando 1.200 linhas…</p>
              <Progress percent={percent} aria-label="Importação" />
              <Button size="small" onClick={() => setPercent(percent >= 90 ? 30 : percent + 20)}>
                Avançar exemplo
              </Button>{' '}
              <Button size="small" type="text">
                Cancelar
              </Button>
            </>
          )}
        </Card>
        <p>As faixas acima são um exemplo de escolha; o guia fixa só o marco dos 2 segundos.</p>
      </Section>

      <Section title="Indicadores">
        <Table
          head={['Componente', 'Onde']}
          rows={[
            ['Button loading', 'Na ação que foi clicada.'],
            ['Spin', 'Sobre uma área que já tem conteúdo.'],
            ['Skeleton', 'Primeira carga, quando se conhece a forma.'],
            ['Progress', 'Há como medir o quanto falta.'],
            ['Table loading', 'Enquanto a lista atualiza.'],
          ]}
        />
      </Section>

      <Section title="Parecer mais rápido">
        <Points items={['Se não dá para encurtar, desvie a atenção com movimento discreto.', 'Mostre partes assim que chegam.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/feedback' }

export default page
