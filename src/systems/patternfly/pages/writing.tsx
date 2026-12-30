import { Alert, Button, Flex } from '@patternfly/react-core'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

function Page() {
  return (
    <>
      <p>
        O texto faz parte do desenho, não é o acabamento. Se é difícil explicar uma tela com palavras, o problema pode
        estar na tela.
      </p>

      <Section title="Antes de escrever">
        <Cards
          items={[
            { title: 'Quem lê', text: 'Use personas, acompanhe entrevistas e anote as palavras que as pessoas usam.' },
            { title: 'O que quer fazer', text: 'Parta do objetivo e das tarefas; imagine a conversa que ajudaria.' },
            { title: 'De onde vem', text: 'Qual caminho trouxe a pessoa até aqui, o que ela já sabe e como se sente.' },
          ]}
        />
      </Section>

      <Section title="Comece pelo benefício">
        <Compare
          good={{ caption: 'O objetivo vem primeiro.', node: <Alert variant="info" variantLabel="Informação:" isInline isPlain title="Para receber avisos, ative as notificações." component="p" /> }}
          bad={{ caption: 'A instrução vem sem motivo.', node: <Alert variant="info" variantLabel="Informação:" isInline isPlain title="Ative as notificações se quiser receber avisos." component="p" /> }}
        />
      </Section>

      <Section title="Diga o que dá para fazer">
        <Compare
          good={{ caption: 'Positivo e com próximo passo.', node: <Alert variant="warning" variantLabel="Atenção:" isInline isPlain title="Para abrir este arquivo, ajuste suas permissões." component="p" /> }}
          bad={{ caption: 'Só o que está proibido.', node: <Alert variant="warning" variantLabel="Atenção:" isInline isPlain title="Suas configurações não permitem o acesso a este arquivo." component="p" /> }}
        />
      </Section>

      <Section title="Curto e direto">
        <Compare
          good={{ caption: 'Um verbo.', node: <Button variant="secondary">Avisar o administrador</Button> }}
          bad={{ caption: 'Palavras sobrando.', node: <Button variant="secondary">Decidir enviar aviso ao administrador</Button> }}
        />
      </Section>

      <Section title="Um nome para cada coisa">
        <Compare
          good={{
            caption: 'O mesmo verbo do começo ao fim.',
            node: (
              <Flex gap={{ default: 'gapSm' }}>
                <Button>Adicionar usuário</Button>
                <Button variant="link">Adicionar grupo</Button>
              </Flex>
            ),
          }}
          bad={{
            caption: 'Dois verbos para a mesma ação confundem.',
            node: (
              <Flex gap={{ default: 'gapSm' }}>
                <Button>Adicionar usuário</Button>
                <Button variant="link">Incluir grupo</Button>
              </Flex>
            ),
          }}
        />
      </Section>

      <Section title="Para todo mundo, em qualquer língua">
        <Table
          head={['Cuidado', 'Por quê']}
          rows={[
            ['Frases curtas e palavras comuns', 'Ajudam quem lê com dificuldade e quem traduz.'],
            ['Não identificar pela cor', 'Escreva “clique em Enviar”, não “clique no botão azul”.'],
            ['Deixar o texto crescer e encolher 50%', 'Traduções mudam muito de tamanho.'],
            ['Sem gírias, metáforas regionais e humor local', 'Não atravessam idiomas.'],
            ['Não dar traços humanos à máquina', 'Evite “o computador sabe quando você entrou”.'],
          ]}
        />
      </Section>

      <Section title="Para leitores de tela">
        <Points
          items={[
            'Rótulos de botões e links fazem sentido sozinhos: nada de “clique aqui”.',
            'Não repita o que o leitor já anuncia, como “botão”.',
            'Se há texto visível, o aria-label começa com ele.',
            'Alternativa de imagem vazia quando ela só enfeita ou repete o texto ao lado.',
            'Títulos em níveis de verdade (H1, H2…).',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/content-design/best-practices' }

export default page
