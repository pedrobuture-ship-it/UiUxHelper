import KeyValuePairs from '@cloudscape-design/components/key-value-pairs'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

// Segundos atrás, unidade e tamanho da unidade.
const moments = [
  ['30s', 30, 'second', 1],
  ['5 min', 300, 'minute', 60],
  ['3 h', 3 * 3600, 'hour', 3600],
  ['2 dias', 2 * 86400, 'day', 86400],
  ['2 semanas', 14 * 86400, 'week', 7 * 86400],
  ['5 meses', 152 * 86400, 'month', 30 * 86400],
  ['2 anos', 730 * 86400, 'year', 365 * 86400],
] as const

const relative = new Intl.RelativeTimeFormat('pt-BR')
const absolute = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })

function Page() {
  const [when, setWhen] = useState<string>('5 min')
  const [now] = useState(() => Date.now())
  const [, seconds, unit, size] = moments.find((m) => m[0] === when)!
  const date = new Date(now - seconds * 1000)
  // Horário de Brasília: UTC−3.
  const iso = new Date(date.getTime() - 3 * 3600_000).toISOString().slice(0, 19) + '-03:00'

  return (
    <>
      <p>
        <b>Relativo</b> é mais fácil de ler e serve à maioria dos casos; <b>absoluto</b> dá o momento exato; <b>ISO</b>{' '}
        serve a máquinas, registros e código.
      </p>

      <Section title="O mesmo momento">
        <Segmented label="Aconteceu há" value={when} options={moments.map((m) => m[0])} onChange={setWhen} />
        <div className="demo">
          <div className="cs-full">
            <KeyValuePairs
              columns={3}
              items={[
                { label: 'Fila criada (relativo)', value: unit === 'second' ? 'agora' : relative.format(-Math.floor(seconds / size), unit) },
                { label: 'Fila criada (absoluto)', value: `${absolute.format(date)} (UTC−3)` },
                { label: 'createdAt (ISO 8601)', value: <code>{iso}</code> },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section title="Unidade do tempo relativo">
        <Table
          head={['Intervalo', 'Mostrar']}
          rows={[
            ['menos de 1 minuto', 'agora'],
            ['menos de 1 hora', 'há N minutos'],
            ['até 24 horas', 'há N horas'],
            ['até 31 dias', 'há N dias ou semanas'],
            ['até 12 meses', 'há N meses'],
            ['mais de 12 meses', 'há N anos'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Todo horário tem um rótulo que diz a qual evento se refere.',
            'Quando importa quem fez, ponha o nome depois do horário, com link para o perfil.',
            'No futuro, “em N minutos”.',
            'O formato absoluto segue o local de quem lê e mostra o fuso.',
            'Em ISO, mostre só a data se a hora não importar.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/timestamps/' }

export default page
