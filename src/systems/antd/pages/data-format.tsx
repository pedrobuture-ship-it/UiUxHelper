import dayjs from 'dayjs'
import { useState } from 'react'
import { Points, Range, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const ago = [
  ['0', 'agora'],
  ['5', '5 min'],
  ['180', '3 h'],
  ['4320', '3 dias'],
  ['600000', 'mais de 1 ano'],
] as const
type Ago = (typeof ago)[number][0]

const relative = (minutes: number) => {
  const then = dayjs().subtract(minutes, 'minute')
  if (minutes < 1) return 'agora mesmo'
  if (minutes < 60) return `há ${minutes} minutos`
  if (minutes < 1440) return `há ${Math.floor(minutes / 60)} horas`
  return then.format(minutes < 525600 ? 'DD/MM HH:mm' : 'DD/MM/YYYY HH:mm')
}

function Page() {
  const [amount, setAmount] = useState(1123)
  const [since, setSince] = useState<Ago>('5')

  return (
    <>
      <p>
        Padronizar dados evita leitura errada. Os exemplos oficiais usam convenções em inglês e chinês; aqui estão{' '}
        <b>adaptados ao português do Brasil</b>.
      </p>

      <Section title="Valores e números">
        <Range label="Valor" value={amount} min={0} max={2000000} step={1} onChange={setAmount} />
        <Table
          head={['Formato', 'Resultado']}
          rows={[
            ['Símbolo da moeda', new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(amount)],
            ['Código da moeda', new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', currencyDisplay: 'code' }).format(amount)],
            ['Número', new Intl.NumberFormat('pt-BR').format(amount)],
            ['Com unidade', `${new Intl.NumberFormat('pt-BR').format(amount)} kg`],
          ]}
        />
        <Points items={['Em tabelas, alinhe números à direita.', 'Progresso em fração: 12/30.']} />
      </Section>

      <Section title="Data e hora">
        <Table
          head={['Formato', 'Exemplo']}
          rows={[
            ['Data', dayjs().format('DD/MM/YYYY')],
            ['Hora, 24 horas', dayjs().format('HH:mm:ss')],
            ['Data e hora', dayjs().format('DD/MM/YYYY HH:mm')],
            ['Intervalo', `${dayjs().subtract(1, 'week').format('DD/MM/YYYY')} a ${dayjs().format('DD/MM/YYYY')}`],
          ]}
        />
        <p>O guia sugere AAAA-MM-DD, que também é o padrão do DatePicker em pt_BR; defina format se o seu público espera DD/MM/AAAA.</p>
      </Section>

      <Section title="Tempo relativo">
        <Segmented<Ago> label="Aconteceu há" value={since} options={ago.map(([v, l]) => [v, l])} onChange={setSince} />
        <p>
          Mostra-se: <b>{relative(Number(since))}</b>
        </p>
        <p>Serve a avisos e mensagens. Passado um dia, mostra-se a data; passado um ano, com o ano.</p>
      </Section>

      <Section title="Dados ocultos e vazios">
        <Table
          head={['Dado', 'Como aparece']}
          rows={[
            ['Valor muito sensível', '***'],
            ['Telefone', '(41) *****-1402'],
            ['E-mail', 'ana*****@example.com'],
            ['Sem dado', '--'],
          ]}
        />
        <Points items={['Oculte o suficiente para proteger e deixe o bastante para reconhecer.', 'Carregando: use Skeleton, não zeros.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/data-format' }

export default page
