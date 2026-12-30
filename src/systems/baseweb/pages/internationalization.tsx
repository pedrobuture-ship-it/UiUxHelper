import { Datepicker } from 'baseui/datepicker'
import { Input } from 'baseui/input'
import LocaleModule from 'baseui/locale'
import { Pagination } from 'baseui/pagination'
import { Select, type Value } from 'baseui/select'
import ptBR from 'date-fns/locale/pt-BR'
import { useState } from 'react'
import { Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

// Num projeto com "type": "module", o Vite pode entregar o módulo CommonJS inteiro no lugar do default.
const LocaleProvider = (LocaleModule as unknown as { default?: typeof LocaleModule }).default ?? LocaleModule

const portuguese = {
  pagination: { prev: 'Anterior', next: 'Próxima', preposition: 'de' },
  select: { placeholder: 'Escolha…', noResultsMsg: 'Nada encontrado', create: 'Criar' },
}

function Demo({ pt }: { pt: boolean }) {
  const [page, setPage] = useState(2)
  const [value, setValue] = useState<Value>([])
  const [date, setDate] = useState<Date | Date[] | null>(new Date(2027, 2, 15))
  return (
    <LocaleProvider locale={pt ? portuguese : {}}>
      <div className="info" style={{ gap: 16, maxWidth: 380 }}>
        <Pagination size="mini" numPages={8} currentPage={page} onPageChange={({ nextPage }) => setPage(Math.min(8, Math.max(1, nextPage)))} />
        <Select aria-label="Cidade" options={[{ id: 1, label: 'Recife' }, { id: 2, label: 'Curitiba' }]} value={value} onChange={(p) => setValue(p.value)} />
        <Datepicker
          aria-label="Data"
          value={date}
          onChange={(e) => setDate(e.date as Date | Date[] | null)}
          locale={pt ? ptBR : undefined}
          formatString={pt ? "d 'de' MMMM 'de' yyyy" : 'MMMM d, yyyy'}
          // o campo com máscara padrão não funciona no React 19
          overrides={{ Input: { component: Input } }}
        />
      </div>
    </LocaleProvider>
  )
}

function Page() {
  const [lang, setLang] = useState<'pt' | 'en'>('pt')
  return (
    <>
      <p>
        Os textos internos dos componentes vêm em <b>inglês</b>. O <code>LocaleProvider</code> troca esses textos, e o
        date-fns cuida das datas.
      </p>

      <Section title="Troque o idioma">
        <Segmented label="Idioma" value={lang} options={[['pt', 'Português'], ['en', 'Original']]} onChange={setLang} />
        <Demo key={lang} pt={lang === 'pt'} />
      </Section>

      <Section title="Como fazer">
        <Snippet
          code={`import LocaleProvider from 'baseui/locale'
import ptBR from 'date-fns/locale/pt-BR'

<LocaleProvider
  locale={{
    pagination: { prev: 'Anterior', next: 'Próxima', preposition: 'de' },
    select: { placeholder: 'Escolha…', noResultsMsg: 'Nada encontrado', create: 'Criar' },
  }}
>
  <Datepicker locale={ptBR} formatString="dd/MM/yyyy" />
</LocaleProvider>`}
        />
      </Section>

      <Section title="Quem cuida do quê">
        <Table
          head={['Assunto', 'Ferramenta']}
          rows={[
            ['Textos dos componentes', <code>LocaleProvider</code>],
            ['Nomes de meses e dias', <>a prop <code>locale</code> do Datepicker</>],
            ['Moeda, números, listas e plural', <><code>Intl</code>, do navegador</>],
            ['Os textos do seu aplicativo', 'A biblioteca de tradução que você já usa'],
            ['Sentido da leitura', 'Veja a página Direita para esquerda'],
          ]}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Só traduza o que usa: o que faltar continua em inglês.',
            'O texto traduzido costuma crescer. Deixe folga em botões e abas.',
            'Não monte frases juntando pedaços; a ordem muda entre idiomas.',
            <>Se aparecer “Element type is invalid”, o empacotador entregou o módulo inteiro: use <code>LocaleProvider.default</code>.</>,
            <>Declare o idioma na página: <code>{'<html lang="pt-BR">'}</code>.</>,
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/guides/internationalization/' }
export default doc
