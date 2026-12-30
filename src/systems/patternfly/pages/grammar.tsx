import { Button, Title } from '@patternfly/react-core'
import { RhUiAddCircleIcon } from '@patternfly/react-icons'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

function Page() {
  return (
    <>
      <p>
        O guia oficial é escrito para o inglês. Aqui está o que vale também em português; os verbos da tabela são a nossa
        tradução dos termos em inglês.
      </p>

      <Section title="Só a primeira maiúscula">
        <Compare
          good={{ caption: 'Frase normal em títulos, menus e botões.', node: <Title headingLevel="h4">Configurações do projeto</Title> }}
          bad={{ caption: 'Maiúscula em cada palavra.', node: <Title headingLevel="h4">Configurações Do Projeto</Title> }}
        />
        <Points
          items={[
            'Nomes próprios, produtos e siglas mantêm a grafia: React, PatternFly, HTML.',
            'Recurso criado pela pessoa aparece como foi escrito.',
            'Ao citar um objeto de API, use a grafia exata (PersistentVolume).',
          ]}
        />
      </Section>

      <Section title="Pontuação">
        <Compare
          good={{ caption: 'Botão sem pontuação; ícone quando precisar.', node: <Button icon={<RhUiAddCircleIcon />}>Adicionar regra</Button> }}
          bad={{ caption: 'Sinal de mais fazendo papel de ícone, e ponto final.', node: <Button>+ Adicionar regra.</Button> }}
        />
        <Table
          head={['Caso', 'Regra']}
          rows={[
            ['Títulos', 'Sem ponto final. Interrogação, sim, quando pergunta (confirmações).'],
            ['Citar a interface', <>Em negrito, sem aspas: clique em <b>Salvar</b>.</>],
            ['“E”', 'Escreva “e”, não “&”.'],
            ['Plural incerto', 'Use o plural, não “conta(s)”.'],
            ['Exclamação', 'Rara, só quando há o que comemorar.'],
            ['Listas', 'Itens na mesma construção gramatical.'],
            ['Intervalos', 'Traço médio: 100–150.'],
          ]}
        />
      </Section>

      <Section title="Pessoa e voz">
        <Points
          items={[
            '“Você” para falar com quem usa; “eu” quando a pessoa concorda com algo (“Li e aceito os termos”).',
            'Evite “o usuário” e “eles”: soa distante.',
            'Voz ativa por padrão. A passiva serve para não culpar: “A senha está incorreta”, não “Você errou a senha”.',
          ]}
        />
      </Section>

      <Section title="Verbos com sentido fixo">
        <Table
          head={['Termo', 'Significa', 'Não confunda com']}
          rows={[
            ['Adicionar (add)', 'Pôr algo que já existe numa lista ou grupo.', 'Criar'],
            ['Criar (create)', 'Fazer algo novo.', 'Adicionar'],
            ['Remover (remove)', 'Tirar de uma lista ou grupo, sem destruir.', 'Excluir'],
            ['Excluir (delete)', 'Apagar de vez.', 'Remover'],
            ['Editar (edit)', 'Alterar um objeto.', '“Modificar” e “Alterar”: evite'],
            ['Cancelar (cancel)', 'Interromper, podendo perder alterações.', 'Fechar'],
            ['Fechar (close)', 'Fechar uma janela.', 'Cancelar e Sair'],
            ['Selecionar (select)', 'Marcar item de lista ou grupo.', 'Escolher, Clicar'],
            ['Mostrar (show)', 'Exibir o que estava oculto.', 'Ver (abrir detalhes) e Expandir'],
          ]}
        />
        <Points items={['Sem “por favor” antes das instruções: é formal demais.', 'Não invente siglas; escreva por extenso na primeira vez.']} />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/content-design/grammar/terminology' }

export default page
