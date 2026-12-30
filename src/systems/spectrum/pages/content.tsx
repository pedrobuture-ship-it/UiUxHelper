import { Button } from '@react-spectrum/s2'
import { useState } from 'react'
import { Cards, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

const moments = {
  instrutivo: { label: 'Instrutivo', when: 'Tarefa de rotina: a pessoa está fazendo algo.', avoid: 'Rodeios, cortesias e entusiasmo fabricado.', text: 'Escolha a camada que quer exportar', button: 'Exportar' },
  convidativo: { label: 'Convidativo', when: 'Descoberta: o sistema está oferecendo algo.', avoid: 'Pressão, urgência e medo de ficar de fora.', text: 'Experimente remover o fundo em um passo', button: 'Experimentar' },
  confirmativo: { label: 'De confirmação', when: 'Algo acabou de acontecer.', avoid: 'Comemoração e importância que o fato não tem.', text: 'Exportado para a área de trabalho', button: 'Abrir pasta' },
  tranquilizador: { label: 'Tranquilizador', when: 'O sistema causou um tropeço.', avoid: 'Alarme, culpa e desculpa vaga.', text: 'Não deu para exportar. O original continua salvo. Tente de novo.', button: 'Tentar de novo' },
  apoio: { label: 'De apoio', when: 'A decisão pesa.', avoid: 'Diminuir o risco, empurrar a venda ou esconder a consequência.', text: 'Excluir a conta apaga todos os seus arquivos e projetos. Não dá para desfazer.', button: 'Excluir conta' },
} as const

type Moment = keyof typeof moments

function Page() {
  const [moment, setMoment] = useState<Moment>('instrutivo')
  const m = moments[moment]

  return (
    <>
      <p>
        A <b>voz</b> é uma só e não muda. O <b>tom</b> é o que se ajusta ao momento: o que a pessoa está fazendo, o que acabou de acontecer e o que se pede dela. Antes dos dois vem a decisão sobre o que
        dizer. O guia da Adobe é escrito para o inglês dos Estados Unidos; aqui está resumido e com exemplos em português.
      </p>

      <Section title="Primeiro decidir, depois escrever">
        <Cards
          items={[
            { title: 'Fazer entender', text: 'O que é, por que importa e o que acontece depois, sem exigir conhecimento técnico.' },
            { title: 'Apoiar a escolha', text: 'Opções, custos, compromissos e consequências ficam claros antes da ação.' },
            { title: 'Fazer avançar', text: 'O texto leva de um passo ao seguinte, na ordem em que a pessoa precisa.' },
            { title: 'Ganhar confiança', text: 'Transparente, respeitoso, previsível e adequado à situação.' },
            { title: 'Pensar como sistema', text: 'O mesmo termo para a mesma coisa em telas, equipes, regiões e canais.' },
          ]}
        />
      </Section>

      <Section title="A voz">
        <Table
          head={['A voz é', 'Ou seja', 'Escreva', 'Evite']}
          rows={[
            ['Clara', 'Direta, sem esconder o que fazer.', 'Salve antes de sair', 'Para garantir a preservação do progresso, salve antes de sair'],
            ['Genuína', 'Honesta, sem encenar emoção.', 'Sua assinatura termina em 28 de maio', 'Que pena ver você partir'],
            ['Concisa', 'Só o necessário.', 'Exportação concluída', 'Seu arquivo foi exportado com sucesso'],
            ['Franca', 'Diz quem fez, por quê e até onde.', 'Ativamos o backup automático deste projeto', 'Backup automático ligado'],
          ]}
        />
      </Section>

      <Section title="O tom">
        <p>Primeiro identifique o tipo de momento; o tom sai dele.</p>
        <Segmented label="Momento" value={moment} options={(Object.keys(moments) as Moment[]).map((k) => [k, moments[k].label])} onChange={setMoment} />
        <Live className="sp-col">
          <p>{m.text}</p>
          <Button variant={moment === 'apoio' ? 'negative' : 'secondary'}>{m.button}</Button>
        </Live>
        <p>
          <b>Quando:</b> {m.when} <b>Fica de fora:</b> {m.avoid}
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/content/voice-and-tone' }

export default page
