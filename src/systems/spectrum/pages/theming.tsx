import { Button, Provider, TextField } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { useState } from 'react'
import { Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'
import { token } from '../tokens'

const box = style({ display: 'flex', alignItems: 'end', flexWrap: 'wrap', gap: 12, padding: 16, borderRadius: 'lg' })

function Page() {
  const [scheme, setScheme] = useState<'light' | 'dark'>('light')
  const [background, setBackground] = useState<'base' | 'layer-1' | 'layer-2'>('base')

  return (
    <>
      <p>
        O Spectrum 2 tem <b>um tema claro e um só tema escuro</b>. Os componentes trocam de cor sozinhos; o produto escolhe o esquema e a camada de fundo no{' '}
        <code>Provider</code>.
      </p>

      <Section title="Experimente">
        <Segmented label="Esquema" value={scheme} options={[['light', 'Claro'], ['dark', 'Escuro']]} onChange={setScheme} />
        <Segmented label="Fundo" value={background} options={['base', 'layer-1', 'layer-2']} onChange={setBackground} />
        <Live>
          <Provider colorScheme={scheme} background={background} locale="pt-BR" styles={box}>
            <TextField label="Projeto" defaultValue="Catálogo de outono" />
            <Button variant="accent">Salvar</Button>
            <Button variant="secondary">Cancelar</Button>
          </Provider>
        </Live>
        <Snippet code={`<Provider colorScheme="${scheme}" background="${background}">\n  <App />\n</Provider>`} />
      </Section>

      <Section title="O mesmo nome, dois valores">
        <Table
          head={['Token', 'Claro', 'Escuro']}
          rows={['background-base-color', 'background-layer-1-color', 'background-layer-2-color', 'background-elevated-color', 'neutral-content-color-default', 'accent-background-color-default'].map((name) => [
            <code>{name}</code>,
            <code>{token(name, 'light')}</code>,
            <code>{token(name, 'dark')}</code>,
          ])}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Sem colorScheme, vale a preferência do sistema de quem usa.',
            'Use as cores pelo nome do token: um valor fixo quebra no outro tema.',
            'Não clareie nem escureça as cores com funções de CSS: os tons foram calculados para os dois temas.',
            'Sobre foto ou fundo colorido, use as variantes estáticas (staticColor) preta ou branca.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://react-spectrum.adobe.com/Provider' }

export default page
