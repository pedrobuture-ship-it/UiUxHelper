import { parseDate } from '@internationalized/date'
import { Button, DateField, NumberField, Provider, type ProviderProps } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { jsx, line, propTable, str } from '../../code'
import { choice } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const box = style({ display: 'flex', flexDirection: 'column', alignItems: 'start', gap: 12, padding: 20, borderRadius: 'lg' })

const texts: Record<string, { date: string; value: string; send: string }> = {
  'pt-BR': { date: 'Data', value: 'Valor', send: 'Enviar' },
  'en-US': { date: 'Date', value: 'Amount', send: 'Send' },
  'de-DE': { date: 'Datum', value: 'Betrag', send: 'Senden' },
  'ar-AE': { date: 'التاريخ', value: 'المبلغ', send: 'إرسال' },
}

function Demo({ v }: { v: Partial<Values> }) {
  const locale = String(v.locale ?? 'pt-BR')
  const t = texts[locale]
  return (
    <Provider
      locale={locale}
      colorScheme={(v.colorScheme || undefined) as ProviderProps['colorScheme']}
      background={(v.background || 'layer-1') as ProviderProps['background']}
      styles={box}
    >
      <DateField label={t.date} defaultValue={parseDate('2026-11-25')} />
      <NumberField label={t.value} defaultValue={1234.5} />
      <Button variant="accent">{t.send}</Button>
    </Provider>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('locale', 'Idioma', 'pt-BR', [['pt-BR', 'Português'], ['en-US', 'Inglês'], ['de-DE', 'Alemão'], ['ar-AE', 'Árabe']]),
    choice('colorScheme', 'Tema', '', [['', 'O da página'], ['light', 'Claro'], ['dark', 'Escuro']]),
    choice('background', 'Fundo', 'layer-1', [['base', 'Base'], ['layer-1', 'Camada 1'], ['layer-2', 'Camada 2']]),
  ],
  Preview: ({ values }) => <Demo key={String(values.locale)} v={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Provider é o <b>contêiner da aplicação</b>: define idioma, tema, fundo e a navegação dos links para tudo que estiver dentro. Todo app com React Spectrum
          começa com um.
        </>
      }
      sections={[
        {
          title: 'Idioma',
          good: { caption: 'Informe o idioma do produto: datas, números e textos internos seguem juntos.', node: <span>{'<Provider locale="pt-BR">'}</span> },
          bad: { caption: 'Sem locale vale o do navegador, que pode não combinar com os textos da tela.', node: <span>{'<Provider>'}</span> },
        },
      ]}
      tips={[
        'Sem colorScheme, o tema segue o do sistema da pessoa.',
        'Um Provider dentro de outro vale só para aquele pedaço, como uma barra sempre escura.',
        'Em idiomas da direita para a esquerda o leiaute é espelhado sozinho.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'DateField', 'NumberField', 'Provider'],
      body: jsx(
        'Provider',
        [str('locale', v.locale), str('colorScheme', v.colorScheme, ''), str('background', v.background)],
        [
          line(`<DateField label="${texts[String(v.locale)].date}" />`, 'locale'),
          line(`<NumberField label="${texts[String(v.locale)].value}" defaultValue={1234.5} />`, 'locale'),
          line(`<Button variant="accent">${texts[String(v.locale)].send}</Button>`, 'locale'),
        ],
      ),
    }),
  props: propTable<ProviderProps>()([
    { name: 'locale', type: 'string', default: 'idioma do navegador', description: 'Idioma no formato BCP 47, como pt-BR.' },
    { name: 'colorScheme', type: "'light' | 'dark' | 'light dark'", default: 'tema do sistema', description: 'Tema claro ou escuro.' },
    { name: 'background', type: "'base' | 'layer-1' | 'layer-2'", default: 'transparente', description: 'Camada de fundo.' },
    { name: 'router', type: '{ navigate, useHref? }', default: '—', description: 'Liga os links à navegação do seu app.' },
    { name: 'elementType', type: 'keyof JSX.IntrinsicElements', default: "'div'", description: 'Elemento desenhado (por exemplo, html).' },
    { name: 'styles', type: 'StyleString', default: '—', description: 'Estilos da macro style().' },
  ]),
}

export default doc
