import { ActionButton, Button, ButtonGroup } from '@react-spectrum/s2'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Page() {
  return (
    <>
      <p>
        O guia de escrita do Spectrum segue o estilo da agência AP e vale para o inglês dos Estados Unidos; cada idioma adapta o que for preciso. Abaixo estão as regras que passam bem para o português,
        resumidas.
      </p>

      <Section title="Maiúsculas">
        <p>
          Só a primeira letra da frase e os nomes próprios, também em botão, aba, menu e título. Caixa alta fica para siglas e extensões de arquivo, nunca para dar ênfase.
        </p>
        <Live>
          <ButtonGroup>
            <Button variant="secondary">Cancelar</Button>
            <Button variant="accent">Salvar alterações</Button>
          </ButtonGroup>
          <ActionButton>Mais opções…</ActionButton>
        </Live>
      </Section>

      <Section title="Pontuação">
        <Table
          head={['Sinal', 'Regra']}
          rows={[
            ['Ponto', 'Frase completa leva; frase curta solta, em toast ou em botão, não.'],
            ['Exclamação', 'Não use: é fácil exagerar e difícil traduzir.'],
            ['E comercial (&)', 'Escreva “e”.'],
            ['Reticências', 'Para algo em andamento ou texto cortado. Em botão, só quando ele abre outra etapa.'],
            ['Dois-pontos', 'Não vão no fim do rótulo de um campo.'],
            ['Ponto e vírgula', 'Troque por ponto ou vírgula.'],
            ['Barra', 'Não junte ideias com “e/ou”: escolha uma palavra.'],
            ['Aspas', 'Só para citar alguém ou um nome de arquivo, e das curvas.'],
          ]}
        />
      </Section>

      <Section title="Frases e pessoas">
        <Points
          items={[
            'Voz ativa na maior parte; a passiva serve para suavizar uma notícia ruim.',
            'Tempos verbais simples: passado, presente e futuro.',
            'Fale com a pessoa (“você”), não por ela. “Eu” só em consentimento ou resposta direta.',
            'Não presuma gênero.',
            'Emoji não entra na interface.',
          ]}
        />
      </Section>

      <Section title="Números, datas e tempo">
        <Points
          items={[
            'Formate datas, horas, números e moedas conforme o idioma da pessoa, com as ferramentas de internacionalização.',
            'Tempo decorrido sobe de unidade: “há 1 dia”, não “há 24 horas”.',
            'Tempo que falta, quando é estimativa, começa com “cerca de”.',
            'Fuso horário só se for inevitável; o ideal é converter para o da pessoa.',
          ]}
        />
      </Section>

      <Section title="Palavras">
        <Table
          head={['Prefira', 'Em vez de', 'Motivo']}
          rows={[
            ['app', 'aplicativo de software', 'Curto e conhecido.'],
            ['o nome da ação: “Desfaça”', 'clique, toque', 'Nem todo mundo usa mouse ou toque.'],
            ['usuários bloqueados', 'lista negra', 'O termo carrega racismo; diga o que foi feito e com o quê.'],
            ['o nome da coisa: “vídeo”, “foto”', 'ativo, asset', 'Genérico demais.'],
            ['o que o controle faz', 'affordance e outros jargões', 'Termo interno não vai para a tela.'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/content/grammar-and-mechanics' }

export default page
