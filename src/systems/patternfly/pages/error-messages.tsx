import { Alert, AlertActionLink } from '@patternfly/react-core'
import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

function Page() {
  return (
    <>
      <p>Uma mensagem de erro aparece quando alguém não consegue seguir. Seja breve e diga o suficiente para destravar.</p>

      <Section title="Três partes">
        <Cards
          items={[
            { title: 'O que aconteceu', text: 'A entrada falhou.' },
            { title: 'Por quê', text: 'A chave SSH não está disponível ou pede senha.' },
            { title: 'Como resolver', text: 'Para entrar no servidor manualmente, clique em Entrar.' },
          ]}
        />
        <Alert variant="danger" variantLabel="Erro:" isInline title="Falha na entrada automática" component="p" actionLinks={<AlertActionLink>Entrar</AlertActionLink>}>
          A chave SSH não está disponível ou pede senha. Para acessar o servidor, entre manualmente.
        </Alert>
      </Section>

      <Section title="Não culpe">
        <Compare
          good={{ caption: 'Fala do problema.', node: <Alert variant="danger" variantLabel="Erro:" isInline isPlain title="As credenciais não foram informadas." component="p" /> }}
          bad={{ caption: 'Aponta o dedo.', node: <Alert variant="danger" variantLabel="Erro:" isInline isPlain title="Você não informou suas credenciais." component="p" /> }}
        />
      </Section>

      <Section title="Sem jargão, com saída">
        <Compare
          good={{ caption: 'Diz o que fazer.', node: <Alert variant="danger" variantLabel="Erro:" isInline isPlain title="A tarefa está desatualizada. Para mantê-la ativa, atualize a versão." component="p" /> }}
          bad={{ caption: 'Código interno e nada a fazer.', node: <Alert variant="danger" variantLabel="Erro:" isInline isPlain title="Erro 5959: versão obsoleta. Término pendente." component="p" /> }}
        />
      </Section>

      <Section title="Na medida">
        <Points
          items={[
            'Só “ocorreu um erro” não ajuda; o funcionamento interno também não.',
            'Comece a solução pelo objetivo: “Para entrar, clique em…”.',
          ]}
        />
      </Section>

      <Section title="Página não encontrada">
        <Points
          items={[
            'Título em linguagem simples; se usar “404”, explique.',
            'Sempre um caminho para a página inicial e, se der, busca ou sugestões.',
            'Sem exclamações, gírias ou piada que cansa na segunda visita.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/content-design/writing-guides/error-messages' }

export default page
