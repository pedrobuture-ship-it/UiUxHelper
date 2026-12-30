import { Calendar, Provider } from '@react-spectrum/s2'
import { style } from '@react-spectrum/s2/style' with { type: 'macro' }
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

const box = style({ padding: 12, borderRadius: 'lg' })

function Page({ dark }: { dark: boolean }) {
  const [locale, setLocale] = useState<'pt-BR' | 'en-US' | 'ja-JP' | 'he-IL'>('pt-BR')

  return (
    <>
      <p>
        Criar para o mundo é mais que traduzir: muda o tamanho do texto, a direção da leitura, o sentido das cores, dos ícones e das imagens.
      </p>

      <Section title="Idioma e direção">
        <p>O Provider recebe o idioma; datas, números, textos internos e o espelhamento acompanham.</p>
        <Segmented label="Idioma" value={locale} options={[['pt-BR', 'Português'], ['en-US', 'Inglês'], ['ja-JP', 'Japonês'], ['he-IL', 'Hebraico']]} onChange={setLocale} />
        <Live>
          <Provider key={locale} locale={locale} colorScheme={dark ? 'dark' : 'light'} background="layer-1" styles={box}>
            <Calendar aria-label="Calendário de exemplo" />
          </Provider>
        </Live>
      </Section>

      <Section title="O texto cresce na tradução">
        <p>Estimativas da IBM citadas pelo guia: quanto mais curto o original, maior a expansão.</p>
        <Table
          head={['Caracteres', 'Expansão estimada', 'Onde costuma estar']}
          rows={[
            ['Até 10', '300%', 'Botões, seletores, abas'],
            ['11 a 20', '200%', 'Rótulos, campos'],
            ['21 a 30', '180%', 'Títulos grandes'],
            ['31 a 50', '160%', 'Títulos pequenos, dicas'],
            ['51 a 70', '140%', 'Parágrafos curtos'],
            ['Mais de 70', '130%', 'Parágrafos longos'],
          ]}
        />
      </Section>

      <Section title="Espelhar ou não (direita para a esquerda)">
        <Table
          head={['Espelha', 'Não espelha']}
          rows={[
            ['A posição dos componentes e das suas partes', 'O que representa tempo, como um reprodutor de vídeo'],
            ['Ícones que indicam movimento, como voltar', 'Ícones de passagem do tempo, como relógio'],
            ['Imagens compostas que contam uma sequência', 'Marcas de conferido e barras'],
          ]}
        />
      </Section>

      <Section title="Cuidados">
        <Points
          items={[
            'Nenhuma cor tem o mesmo sentido em toda cultura: acompanhe sempre de texto ou ícone.',
            'Marcas de “certo” e “X”, gestos de mão e animais mudam de sentido de um país para outro.',
            'Não escreva texto dentro de ícones e ilustrações.',
            'Japonês, chinês e tailandês costumam pedir letra e entrelinha maiores, e nem todo idioma usa itálico para ênfase.',
            'Escolha fotos, pessoas e datas comemorativas pensando em cada região.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/inclusivity/internationalization' }

export default page
