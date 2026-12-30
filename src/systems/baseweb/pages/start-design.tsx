import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const Page = () => (
  <>
    <p>
      A Uber publica a galeria de componentes da Base na comunidade do <b>Figma</b>. Você duplica o arquivo e trabalha na
      sua cópia.
    </p>

    <Section title="Passo a passo">
      <ol>
        <li>Abra o perfil da Uber na comunidade do Figma e procure por Base Gallery.</li>
        <li>Duplique o arquivo. Ele é grande e pode demorar.</li>
        <li>Copie componentes para os seus rascunhos ou, num plano de equipe, publique a cópia como biblioteca.</li>
      </ol>
    </Section>

    <Section title="Para falar a mesma língua do código">
      <Table
        head={['No desenho', 'No código']}
        rows={[
          ['Cor de fundo, texto ou borda', <><code>backgroundPrimary</code>, <code>contentPrimary</code>, <code>borderOpaque</code></>],
          ['Estilo de texto', <><code>HeadingLarge</code>, <code>LabelMedium</code>, <code>ParagraphSmall</code></>],
          ['Espaço de 16 px', <code>scale600</code>],
          ['Colunas da tela', '4 no celular, 8 no tablet, 12 no computador'],
          ['Peso do botão', <code>kind</code>],
        ]}
      />
    </Section>

    <Section title="Ao entregar">
      <Points
        items={[
          'Use os nomes acima no lugar de valores soltos.',
          'Marque o que muda no tema e o que seria uma exceção: a exceção custa mais para manter.',
          'Desenhe os estados: foco, erro, espera e vazio.',
          'A fonte Uber Move é da empresa. No seu projeto, escolha outra e ajuste o tema.',
        ]}
      />
    </Section>
  </>
)

const doc: PageDoc = { Page, source: 'https://baseweb.design/blog/base-figma-community/' }
export default doc
