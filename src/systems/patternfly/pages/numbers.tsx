import { Truncate } from '@patternfly/react-core'
import { useState } from 'react'
import { Points, Range, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

const moment = new Date(Date.UTC(2026, 8, 17, 18, 30, 11))
const formats = {
  data: { dateStyle: 'long' },
  curta: { dateStyle: 'medium' },
  'data e hora': { dateStyle: 'long', timeStyle: 'long' },
} as const

function Page() {
  const [locale, setLocale] = useState<'pt-BR' | 'en-US'>('pt-BR')
  const [format, setFormat] = useState<keyof typeof formats>('data')
  const [width, setWidth] = useState(260)

  return (
    <>
      <p>
        Use <b>algarismos</b> (“3 dias úteis”), que se acham num passar de olhos. Datas, horas e números seguem a língua de
        quem lê: gere-os por biblioteca ou pelo próprio navegador, nunca escritos à mão.
      </p>

      <Section title="Datas e horas">
        <div className="options">
          <Segmented label="Idioma" value={locale} options={['pt-BR', 'en-US']} onChange={setLocale} />
          <Segmented label="Formato" value={format} options={Object.keys(formats) as (keyof typeof formats)[]} onChange={setFormat} />
        </div>
        <div className="demo">{new Intl.DateTimeFormat(locale, { ...formats[format], timeZone: 'UTC' }).format(moment)}</div>
        <Points
          items={[
            'O guia traz o padrão americano (September 17, 2026); em português, localize.',
            'Mostre no fuso de quem lê ou em UTC; com vários fusos, UTC.',
            'Duração: HH:MM:SS ou HH:MM.',
          ]}
        />
      </Section>

      <Section title="Tempo relativo">
        <Table
          head={['Há quanto tempo', 'Como escrever']}
          rows={[
            ['Menos de 1 minuto', '“Agora mesmo” (sem segundos)'],
            ['Menos de 1 hora', 'minutos: “há 4 minutos”'],
            ['Menos de 1 dia', 'horas: “há 4 horas”'],
            ['Menos de 1 mês', 'dias: “há 24 dias”'],
            ['Menos de 1 ano', 'meses: “há 10 meses”'],
            ['1 ano ou mais', 'anos: “há 5 anos”'],
          ]}
        />
      </Section>

      <Section title="Dinheiro e unidades">
        <Table
          head={['Regra', 'Exemplo']}
          rows={[
            ['Moeda pelo código ISO quando der', 'BRL 1.500,00 · EUR 1.500,00'],
            ['Espaço entre número e unidade, menos em %', '75 kg · 75%'],
            ['Armazenamento em unidades binárias', 'KiB, MiB, GiB (1 KiB = 1024 bytes)'],
            ['Bit e byte são diferentes', 'Mbps (bits) · MBps (bytes)'],
            ['Unidade sem plural e, se couber, por extenso', '“há 6 segundos”, não “há 6s”'],
            ['Mesma unidade no intervalo', '“de 10 a 75 segundos”'],
          ]}
        />
      </Section>

      <Section title="Cortar texto">
        <Range label="Largura" value={width} min={120} max={420} step={20} unit="px" onChange={setWidth} />
        <div className="demo" style={{ width, maxWidth: '100%' }}>
          <Truncate content="demo1.interno-el9.satelite.exemplo.com" position="middle" />
        </div>
        <Points
          items={[
            'Corte no começo, meio ou fim conforme onde está a parte que distingue os nomes.',
            'Sobram pelo menos 4 caracteres, e há como ver o texto inteiro (dica até uns 150 caracteres).',
            'Não corte itens de navegação nem cabeçalhos de coluna.',
            'Evite cortar bem antes ou depois de pontuação.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/content-design/grammar/numerics' }

export default page
