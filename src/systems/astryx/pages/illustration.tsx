import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { picture } from '../data'

function Page() {
  const [size, setSize] = useState(120)

  return (
    <>
      <p>
        A documentação não traz um banco de ilustrações: traz regras de uso. Ilustração aparece onde ajuda a entender a
        situação, e o desenho fica por conta de cada produto. O desenho abaixo foi feito para este site.
      </p>

      <Section title="Onde usar">
        <Table
          head={['Situação', 'Exemplos']}
          rows={[
            ['Telas vazias', 'Sem dados, primeira vez, busca sem resultado'],
            ['Boas-vindas', 'Apresentação de recurso, assistente de configuração'],
            ['Novidades', 'Anúncio de recurso, convite a um plano'],
            ['Erros', 'Sem permissão, não encontrado, serviço fora'],
          ]}
        />
      </Section>

      <Section title="Tamanho">
        <Range label="Ilustração" value={size} min={120} max={240} step={20} unit="px" onChange={setSize} />
        <EmptyState
          icon={<img src={picture('#7db7e8', '#2f7d5c')} alt="" width={size} height={size} />}
          title="Nenhum álbum ainda"
          description="Envie as primeiras fotos para criar um."
          actions={<Button label="Enviar fotos" variant="primary" />}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Um só estilo no produto, simples e plano, que funcione no claro e no escuro.',
            'Entre 120px (dentro de uma região) e 240px (tela inteira), centralizada, com texto abaixo.',
            'Sempre com título e uma frase sobre o que fazer.',
            'No EmptyState, a imagem vai na propriedade icon.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/illustrations' }

export default page
