import { Button, Tag } from 'tdesign-react'
import { Points, Section, Table } from '../../page'
import { Compare } from '../../usage'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O TDesign <b>não tem um guia de escrita</b>. O que existe são recomendações espalhadas pelas diretrizes dos
        componentes; elas estão reunidas aqui. Os limites de texto foram pensados em chinês: em português, conte com frases
        um pouco mais longas.
      </p>

      <Section title="Botões que dizem o que acontece">
        <p>Em diálogos e confirmações, o texto explica o objetivo e a consequência, e o botão usa o verbo do resultado.</p>
        <Compare
          good={{
            caption: 'A pergunta diz o efeito e o botão repete a ação.',
            node: (
              <div className="stack" style={{ gap: 8 }}>
                <span>Excluir o projeto apaga os arquivos dele.</span>
                <div className="row">
                  <Button variant="outline">Manter projeto</Button>
                  <Button theme="danger">Excluir projeto</Button>
                </div>
              </div>
            ),
          }}
          bad={{
            caption: '“Sim” e “Não” obrigam a reler a pergunta.',
            node: (
              <div className="stack" style={{ gap: 8 }}>
                <span>Tem certeza?</span>
                <div className="row">
                  <Button variant="outline">Não</Button>
                  <Button>Sim</Button>
                </div>
              </div>
            ),
          }}
        />
      </Section>

      <Section title="Etiquetas curtas">
        <Compare
          good={{
            caption: 'Poucas e curtas.',
            node: (
              <div className="row">
                <Tag>Urgente</Tag>
                <Tag>Financeiro</Tag>
                <Tag>Revisão</Tag>
              </div>
            ),
          }}
          bad={{
            caption: 'Uma frase dentro da etiqueta não se lê de relance.',
            node: <Tag>Aguardando a revisão do time financeiro</Tag>,
          }}
        />
      </Section>

      <Section title="Limites sugeridos pelas diretrizes">
        <Table
          head={['Onde', 'Recomendação']}
          rows={[
            ['Etiqueta', 'De 2 a 6 caracteres chineses, e 3 a 5 etiquetas por item.'],
            ['Dica (Tooltip)', 'Até três linhas.'],
            ['Célula de tabela', 'Até três linhas; o resto aparece na dica.'],
            ['Tela vazia', 'Orientação de até duas linhas, fácil de entender.'],
            ['Passo do guia', 'Só o essencial, sem acumular funções.'],
            ['Interruptor', 'Diga o que ele controla, sem “não” nem palavras de sentido contrário.'],
            ['Alerta', 'Claro, sem frases vagas.'],
          ]}
        />
      </Section>

      <Section title="Em português (sugestão desta pasta)">
        <Points
          items={[
            'Trate a pessoa por “você” e prefira a voz ativa.',
            'Escreva só a primeira letra em maiúscula em títulos e botões.',
            'Erro: diga o que aconteceu e como resolver.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/react/components/dialog' }

export default page
