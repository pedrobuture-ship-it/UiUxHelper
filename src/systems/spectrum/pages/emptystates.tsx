import { Button, ButtonGroup, Content, Heading, IllustratedMessage } from '@react-spectrum/s2'
import CloudUpload from '@react-spectrum/s2/illustrations/linear/CloudUpload'
import Error from '@react-spectrum/s2/illustrations/linear/Error'
import NoSearchResults from '@react-spectrum/s2/illustrations/linear/NoSearchResults'
import { useState } from 'react'
import { Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

const cases = {
  first: { Art: CloudUpload, title: 'Envie suas primeiras fotos', text: 'Arraste arquivos para cá ou escolha no computador.', action: 'Escolher arquivos' },
  search: { Art: NoSearchResults, title: 'Nenhum resultado', text: 'Tente outras palavras ou limpe os filtros.', action: 'Limpar filtros' },
  error: { Art: Error, title: 'Não deu para carregar as fotos', text: 'Elas continuam salvas. Verifique a conexão e tente de novo.', action: 'Tentar de novo' },
} as const

type Case = keyof typeof cases

function Page() {
  const [which, setWhich] = useState<Case>('first')
  const c = cases[which]

  return (
    <>
      <p>
        Uma tela vazia diz por que não há nada e o que fazer. No Spectrum ela é montada com o <b>IllustratedMessage</b>: ilustração, título, descrição e, se houver, botões.
      </p>

      <Section title="Três casos">
        <Segmented label="Caso" value={which} options={[['first', 'Primeiro uso'], ['search', 'Busca sem resultado'], ['error', 'Falha']]} onChange={setWhich} />
        <Live className="sp-col">
          <IllustratedMessage>
            <c.Art />
            <Heading>{c.title}</Heading>
            <Content>{c.text}</Content>
            <ButtonGroup>
              <Button variant="accent">{c.action}</Button>
            </ButtonGroup>
          </IllustratedMessage>
        </Live>
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Ofereça um próximo passo; botão chama mais que link.',
            'Em erro ou assunto crítico, só ilustração de linhas: as cores do gradiente podem parecer aviso ou sucesso.',
            'Ilustração em gradiente, no máximo uma por tela; várias juntas pedem a de linhas.',
            'Não aumente nem reduza a ilustração de linhas fora dos tamanhos previstos.',
            'Não use para vender outra coisa.',
            'Horizontal quando há largura; vertical em tela estreita.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://react-spectrum.adobe.com/IllustratedMessage' }

export default page
