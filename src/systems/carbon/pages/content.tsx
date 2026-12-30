import { Button, TextInput } from '@carbon/react'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const tones = {
  erro: ['Pagamento recusado. Confira o número do cartão.', 'Curto e direto: o que houve e o que fazer.'],
  boas: ['Que bom ter você aqui. Vamos criar o primeiro projeto?', 'Frases completas e um convite.'],
}

function Page() {
  const [tone, setTone] = useState<keyof typeof tones>('erro')

  return (
    <>
      <p>Escreva simples, claro e fácil de entender, com palavras do dia a dia. Entre uma palavra curta e uma bonita, fique com a curta.</p>

      <Section title="Voz e tom">
        <p>A voz é a personalidade e não muda. O tom muda conforme o momento.</p>
        <Segmented label="Momento" value={tone} options={[['erro', 'Erro'], ['boas', 'Boas-vindas']]} onChange={setTone} />
        <div className="demo">
          <p>“{tones[tone][0]}”</p>
          <small>{tones[tone][1]}</small>
        </div>
      </Section>

      <Section title="Maiúsculas">
        <p>Use maiúscula só no começo da frase e em nomes próprios, em todos os textos da interface.</p>
        <Compare
          good={{ caption: 'Capitalização de frase.', node: <Button size="sm">Adicionar usuário</Button> }}
          bad={{ caption: 'Cada Palavra ou TUDO em maiúsculas é mais lento de ler.', node: <Button size="sm">ADICIONAR NOVO Usuário</Button> }}
        />
      </Section>

      <Section title="Frases">
        <Compare
          good={{ caption: 'Presente e voz ativa.', node: <TextInput id="w-ok" labelText="E-mail" helperText="Enviamos o recibo para este endereço." /> }}
          bad={{ caption: 'Cortesia sobrando, voz passiva e futuro.', node: <TextInput id="w-bad" labelText="Por favor, informe o seu e-mail:" helperText="O recibo será enviado por nós." /> }}
        />
        <Points
          items={[
            'Fale com a pessoa por “você”; “meu” só em rótulos como “Minha conta”.',
            'Voz ativa; a passiva só quando quem age é o sistema.',
            'Evite “por favor” e “obrigado” em excesso.',
            'No máximo um ponto de exclamação por contexto, e só para coisa boa.',
            'Linguagem inclusiva, sem termos com viés.',
          ]}
        />
      </Section>

      <Section title="Rótulos de ação">
        <p>A mesma ação leva sempre o mesmo nome. Alguns pares que confundem:</p>
        <Table
          head={['Use', 'Quando']}
          rows={[
            ['Excluir', 'O item deixa de existir.'],
            ['Remover', 'Sai desta lista, mas continua existindo.'],
            ['Criar', 'Nasce algo novo.'],
            ['Adicionar', 'Algo que já existe entra num conjunto.'],
            ['Cancelar', 'Desiste e não grava.'],
            ['Fechar', 'Só tira da frente.'],
          ]}
        />
        <p>
          <small>A tabela é uma adaptação em português; a lista oficial de rótulos é em inglês.</small>
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.carbondesignsystem.com/building-blocks/foundations/content' }
export default page
