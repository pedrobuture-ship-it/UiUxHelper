import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const kits = [
  ['Web', 'https://www.figma.com/community/file/1053279236128724321', 'Componentes e estilos para telas de computador.'],
  ['Mobile', 'https://www.figma.com/community/file/1053279585699097956', 'A versão para celular.'],
  ['Gráficos', 'https://www.figma.com/community/file/1202507505468414219', 'Visualização de dados.'],
  ['Ícones', 'https://www.figma.com/community/file/1543189085651776104', 'A coleção de ícones.'],
] as const

function Page() {
  return (
    <>
      <p>
        O site oficial reúne os recursos de design em uma página própria, com arquivos para <b>Figma</b> e para outras
        ferramentas de desenho.
      </p>

      <Section title="Bibliotecas no Figma Community">
        <Cards
          items={kits.map(([title, url, text]) => ({
            title,
            text: (
              <>
                {text}{' '}
                <a href={url} target="_blank" rel="noreferrer">
                  Abrir no Figma
                </a>
              </>
            ),
          }))}
        />
      </Section>

      <Section title="Por onde começar">
        <Points
          items={[
            'Monte a tela com os componentes da biblioteca antes de desenhar algo novo.',
            'Trabalhe em um quadro de 1440px ou 1920px de largura, as medidas que o guia de layout usa.',
            'Use os estilos de cor e de texto do arquivo, que correspondem aos tokens do código.',
            'Veja cada tela no tema claro e no escuro.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/source' }

export default page
