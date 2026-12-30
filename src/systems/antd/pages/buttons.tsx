import { DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Flex, Tooltip } from 'antd'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O botão deve <b>levar à ação desejada</b> e <b>ajudar a não errar</b>. A ênfase e a posição fazem metade do trabalho.
      </p>

      <Section title="Tipos">
        <Table
          head={['Exemplo', 'Uso']}
          rows={[
            [<Button type="primary">Publicar</Button>, 'A ação recomendada. No máximo uma por grupo.'],
            [<Button>Salvar rascunho</Button>, 'Ações comuns. Na dúvida, este.'],
            [<Button type="dashed" icon={<PlusOutlined />}>Adicionar item</Button>, 'Acrescentar conteúdo numa área.'],
            [<Button type="text">Editar</Button>, 'Baixa ênfase, como ações numa tabela.'],
            [<Button danger>Excluir</Button>, 'Há risco envolvido.'],
            [
              <Tooltip title="Excluir">
                <Button icon={<DeleteOutlined />} aria-label="Excluir" />
              </Tooltip>,
              'Pouco espaço. Só ícone pede dica.',
            ],
          ]}
        />
      </Section>

      <Section title="Ordem e lugar">
        <Flex gap={8} justify="end">
          <Button>Voltar</Button>
          <Button type="primary">Avançar</Button>
        </Flex>
        <Points
          items={[
            'Siga a leitura: primeiro o que se pede à pessoa, depois o que traz risco.',
            '"Voltar" fica à esquerda, porque é o passo anterior.',
            'Botões no cabeçalho agem sobre o assunto; no rodapé, concluem um corpo longo ou com várias partes.',
            'Muitos botões: agrupe por tema, recolha os menos importantes num menu.',
          ]}
        />
      </Section>

      <Section title="Rótulos">
        <Points
          items={[
            'Comece por um verbo que diga o resultado: "Publicar", "Entrar", "Cadastrar".',
            'Quando a ação principal é negativa, deixe a consequência à vista: "Excluir" e "Cancelar".',
            'O padrão do pacote é "OK" e "Cancelar"; troque quando um verbo disser mais.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/buttons' }

export default page
