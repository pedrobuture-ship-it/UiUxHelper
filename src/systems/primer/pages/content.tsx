import { Button, Link, RelativeTime, Text } from '@primer/react'
import { useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const now = Date.now()

function Page() {
  const [date] = useState(() => new Date(now - 3 * 864e5))

  return (
    <>
      <p>
        O texto faz parte da interface. O Primer pede uma voz <b>clara sem ser fria</b>, próxima sem virar gíria, e que
        ajude sem mandar. Os exemplos oficiais são em inglês; em português, as mesmas ideias valem.
      </p>

      <Section title="Regras rápidas">
        <Points
          items={[
            'Frases simples, voz ativa, sem palavras sobrando.',
            'Caixa de frase: só a primeira letra maiúscula. Na dúvida, não capitalize.',
            'A mesma coisa tem o mesmo nome no produto todo.',
            'Sem gírias, referências culturais ou linguagem com gênero desnecessário.',
            'Humor com muito cuidado, e nunca em erro ou espera.',
          ]}
        />
      </Section>

      <Section title="Botões e rótulos">
        <Compare
          good={{ caption: 'Verbo que diz o que acontece, sem ponto.', node: <div><Button variant="primary">Salvar preferências</Button></div> }}
          bad={{ caption: 'Pontuação, maiúsculas e nada específico.', node: <div><Button variant="primary">Clique Aqui!</Button></div> }}
        />
      </Section>

      <Section title="Mensagens de erro">
        <Table
          head={['Prefira', 'Evite']}
          rows={[
            ['Digite um nome', 'Erro 1234567890'],
            ['O nome precisa ter de 2 a 20 caracteres', 'Você esqueceu o nome'],
            ['Digite o número do cartão', 'Campo obrigatório'],
            ['Todas as verificações falharam', 'Ops! Desculpe, algo deu errado'],
          ]}
        />
        <p>Diga o que houve e como resolver, sem culpar a pessoa e sem pedir desculpa a cada linha.</p>
      </Section>

      <Section title="Links">
        <Compare
          good={{ caption: 'O link diz o destino.', node: <Text>Veja <Link href="#/primer/content" inline>os preços do plano</Link>.</Text> }}
          bad={{ caption: '“Aqui” não diz nada fora da frase.', node: <Text>Para ver os preços, <Link href="#/primer/content" inline>clique aqui</Link>.</Text> }}
        />
      </Section>

      <Section title="Datas">
        <p>
          Recentes aparecem em relação a hoje (<RelativeTime lang="pt-BR" date={date} />); antigas, como data. O que
          tem prazo, como a validade de uma chave, mostra dia da semana, dia, mês e ano.
        </p>
      </Section>

      <Section title="Citando a interface">
        <Points
          items={[
            'Botão e link citados ficam em negrito, escritos como na tela.',
            'Nome de página ou seção que não é clicável vai entre aspas.',
            'Pastas e arquivos em fonte de código.',
            'Fale com a pessoa por “você” e chame as coisas dela de “seu” e “sua”.',
          ]}
        />
      </Section>
    </>
  )
}

export default { Page, source: 'https://primer.style/product/getting-started/foundations/content/' } satisfies PageDoc
