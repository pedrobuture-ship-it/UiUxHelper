import type { ISODateString } from '@astryxdesign/core/Calendar'
import { DateInput } from '@astryxdesign/core/DateInput'
import { InternationalizationProvider, type InternationalizationProviderProps } from '@astryxdesign/core/i18n'
import ar from '@astryxdesign/core/locales/ar-SA.generated.js'
import es from '@astryxdesign/core/locales/es-ES.generated.js'
import fr from '@astryxdesign/core/locales/fr-FR.generated.js'
import ptBR from '@astryxdesign/core/locales/pt-BR.generated.js'
import { Pagination } from '@astryxdesign/core/Pagination'
import { VStack } from '@astryxdesign/core/Stack'
import { useState } from 'react'
import { line, propTable, raw, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const messages = { 'pt-BR': ptBR, 'es-ES': es, 'fr-FR': fr, 'ar-SA': ar }

/** Nome do catálogo importado; o inglês já vem embutido. */
const catalogs: Record<string, string> = { 'pt-BR': 'ptBR', 'es-ES': 'es', 'fr-FR': 'fr', 'ar-SA': 'ar' }

function Demo({ values }: { values: Values }) {
  const locale = String(values.locale)
  const [page, setPage] = useState(2)
  const [date, setDate] = useState('2026-03-15' as ISODateString)
  return (
    <div dir={locale.startsWith('ar') ? 'rtl' : 'ltr'} className="ax-narrow">
      <InternationalizationProvider locale={locale} messages={messages} calendar={(values.calendar || undefined) as InternationalizationProviderProps['calendar']}>
        <VStack gap={3} hAlign="center">
          <DateInput label="Data" isLabelHidden value={date} onChange={(d) => d && setDate(d)} />
          <Pagination page={page} onChange={setPage} totalItems={95} pageSize={10} variant="count" />
          <Pagination page={page} onChange={setPage} totalPages={5} />
        </VStack>
      </InternationalizationProvider>
    </div>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('locale', 'Idioma', 'pt-BR', [['pt-BR', 'Português'], ['en', 'Inglês'], ['es-ES', 'Espanhol'], ['fr-FR', 'Francês'], ['ar-SA', 'Árabe']]),
    choice('calendar', 'Calendário', '', [['', 'Do idioma'], ['buddhist', 'Budista'], ['persian', 'Persa']]),
  ],
  Preview: ({ values }) => <Demo values={values} />,
  Usage: () => (
    <Usage
      intro={<>InternationalizationProvider define o <b>idioma dos textos internos</b> dos componentes (botões, avisos, nomes para leitor de tela) e o formato de datas e números.</>}
      tips={[
        'Sem ele, os textos internos saem em inglês.',
        'Importe o catálogo pronto de @astryxdesign/core/locales; há português do Brasil.',
        'Ele não muda a direção da página: ponha dir="rtl" no elemento para idiomas da direita para a esquerda.',
        'Os textos que você passa (rótulos, mensagens) continuam sendo seus: traduza-os na aplicação.',
      ]}
    />
  ),
  code: (v) => {
    const locale = String(v.locale)
    const catalog = catalogs[locale]
    return example({
      imports: ['InternationalizationProvider', 'Pagination'],
      extraImports: [raw('locale', !!catalog, `import ${catalog} from '@astryxdesign/core/locales/${locale}.generated.js'`)],
      body: [
        line('<InternationalizationProvider'),
        ...[str('locale', locale), raw('locale', !!catalog, `messages={{ '${locale}': ${catalog} }}`), str('calendar', v.calendar, '')].flatMap((a) => (a ? [{ ...a, text: `  ${a.text}` }] : [])),
        line('>'),
        line('  <Pagination page={2} onChange={() => {}} totalPages={5} />'),
        line('</InternationalizationProvider>'),
      ],
    })
  },
  props: propTable<InternationalizationProviderProps>()([
    { name: 'locale', type: 'string', default: '—', description: 'Etiqueta BCP 47, como pt-BR.' },
    { name: 'messages', type: 'ProviderMessagesByLocale', default: '—', description: 'Catálogos por idioma.' },
    { name: 'overrides', type: 'Overrides', default: '—', description: 'Troca de textos específicos.' },
    { name: 'dir', type: "'ltr' | 'rtl'", default: 'pelo idioma', description: 'Direção informada aos componentes.' },
    { name: 'calendar', type: 'string', default: 'pelo idioma', description: 'Sistema de calendário: buddhist, persian, hebrew…' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O conteúdo.' },
  ]),
}

export default doc
