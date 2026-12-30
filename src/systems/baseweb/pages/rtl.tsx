import { DarkTheme, LightTheme, ThemeProvider } from 'baseui'
import { Button } from 'baseui/button'
import { ArrowRight, Search } from 'baseui/icon'
import { Input } from 'baseui/input'
import { ListItem, ListItemLabel } from 'baseui/list'
import { Switch } from 'baseui/switch'
import { useState } from 'react'
import { Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page({ dark }: { dark: boolean }) {
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('rtl')
  const [on, setOn] = useState(true)
  const rtl = direction === 'rtl'

  return (
    <>
      <p>
        Árabe, hebraico e persa se leem da direita para a esquerda. A tela inteira se <b>espelha</b>, e não só o texto.
      </p>

      <Section title="Veja espelhar">
        <Segmented label="Leitura" value={direction} options={[['ltr', 'Esquerda → direita'], ['rtl', 'Direita → esquerda']]} onChange={setDirection} />
        <ThemeProvider theme={{ ...(dark ? DarkTheme : LightTheme), direction }}>
          <div dir={direction} lang={rtl ? 'ar' : 'pt-BR'} className="info" style={{ gap: 16, maxWidth: 380 }}>
            <Input aria-label={rtl ? 'إلى أين؟' : 'Para onde?'} placeholder={rtl ? 'إلى أين؟' : 'Para onde?'} startEnhancer={() => <Search size={16} title="" />} />
            <ul style={{ padding: 0, margin: 0 }}>
              <ListItem endEnhancer={() => <span>42</span>}>
                <ListItemLabel description={rtl ? 'أمس' : 'Ontem'}>{rtl ? 'المطار' : 'Aeroporto'}</ListItemLabel>
              </ListItem>
            </ul>
            <Switch checked={on} onChange={(e) => setOn(e.currentTarget.checked)}>
              {rtl ? 'الإشعارات' : 'Notificações'}
            </Switch>
            <div>
              <Button endEnhancer={() => <ArrowRight size={16} title="" style={{ transform: rtl ? 'scaleX(-1)' : undefined }} />}>{rtl ? 'متابعة' : 'Continuar'}</Button>
            </div>
          </div>
        </ThemeProvider>
      </Section>

      <Section title="Como ligar">
        <p>São dois lugares, sempre juntos: o HTML e o tema.</p>
        <Snippet
          code={`<html dir="rtl" lang="ar">

<BaseProvider theme={{ ...LightTheme, direction: 'rtl' }}>`}
        />
      </Section>

      <Section title="O que espelha">
        <Table
          head={['Espelha', 'Fica igual']}
          rows={[
            ['Ordem das colunas e dos botões', 'Números e telefones'],
            ['Setas de voltar e avançar', 'Logotipos'],
            ['Barras de andamento', 'Relógios e controles de vídeo'],
          ]}
        />
      </Section>

      <Section title="No seu CSS">
        <Points
          items={[
            <>Prefira <code>marginInlineStart</code> a <code>marginLeft</code>: ele acompanha a leitura.</>,
            'Os ícones não giram sozinhos. Neste exemplo, espelhei a seta do botão com CSS.',
            'Teste com texto de verdade, e não só com a página invertida.',
          ]}
        />
      </Section>
    </>
  )
}

const doc: PageDoc = { Page, source: 'https://baseweb.design/guides/bidirectionality/' }
export default doc
