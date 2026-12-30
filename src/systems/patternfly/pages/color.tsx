import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'
import { Swatches } from '../tokens'

const nonstatus = [['blue', 'azul'], ['green', 'verde'], ['orange', 'laranja'], ['purple', 'roxo'], ['red', 'vermelho'], ['teal', 'azul-petróleo'], ['yellow', 'amarelo'], ['gray', 'cinza']] as const

function Page({ dark }: { dark: boolean }) {
  return (
    <>
      <p>
        A paleta segue as cores da marca Red Hat, mas você aplica a cor por <b>token semântico</b>: escolhe a função, e o
        valor muda sozinho no tema escuro. Os valores abaixo são os do tema atual; clique para copiar o <code>var()</code>.
      </p>

      <Section title="Marca">
        <p>“Azul PatternFly”: ações principais e estado ativo.</p>
        <Swatches
          dark={dark}
          items={[
            ['global--color--brand--default', 'Padrão'],
            ['global--color--brand--hover', 'Ao passar o mouse'],
            ['global--color--brand--clicked', 'Ao clicar'],
          ]}
        />
      </Section>

      <Section title="Fundos">
        <p>Primário para o conteúdo; secundário para a moldura (menu e cabeçalho) e áreas de apoio.</p>
        <Swatches
          dark={dark}
          items={[
            ['global--background--color--primary--default', 'Primário'],
            ['global--background--color--primary--hover', 'Primário, hover'],
            ['global--background--color--secondary--default', 'Secundário'],
            ['global--background--color--secondary--hover', 'Secundário, hover'],
          ]}
        />
      </Section>

      <Section title="Texto, ícones e bordas">
        <Swatches
          dark={dark}
          items={[
            ['global--text--color--regular', 'Texto'],
            ['global--text--color--subtle', 'Texto secundário'],
            ['global--text--color--link--default', 'Link'],
            ['global--text--color--disabled', 'Texto desativado'],
            ['global--icon--color--regular', 'Ícone'],
            ['global--border--color--default', 'Borda'],
          ]}
        />
      </Section>

      <Section title="Status">
        <Swatches
          dark={dark}
          items={[
            ['global--color--status--danger--default', 'Perigo'],
            ['global--color--status--warning--default', 'Atenção'],
            ['global--color--status--success--default', 'Sucesso'],
            ['global--color--status--info--default', 'Informação'],
            ['global--color--status--custom--default', 'Personalizado'],
            ['global--background--color--disabled--default', 'Fundo desativado'],
          ]}
        />
      </Section>

      <Section title="Sem status">
        <p>Para categorizar (rótulos, faixas) sem sugerir que algo vai bem ou mal.</p>
        <Swatches dark={dark} items={nonstatus.map(([n, label]) => [`global--color--nonstatus--${n}--default`, label])} />
      </Section>

      <Section title="Contraste">
        <Cards
          items={[
            { title: '4,5 : 1', text: 'Texto normal.' },
            { title: '3 : 1', text: 'Texto grande, gráficos e outros elementos da interface.' },
            { title: 'Alto contraste', text: 'Há um modo à parte, com texto a 7:1 (ver Temas).' },
          ]}
        />
        <Points items={['Cor nunca é o único sinal: acompanhe com ícone ou texto.', 'Se combinar cores fora das recomendações, meça o contraste.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/foundations-and-styles/colors' }

export default page
