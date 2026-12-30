import { Empty, Result, Segmented } from 'antd'
import { useState } from 'react'
import { Points, Section } from '../../page'
import type { PageDoc } from '../../types'

const options = ['Vazio', 'Vazio simples', '403', '404', '500'] as const

function Page() {
  const [which, setWhich] = useState<(typeof options)[number]>('Vazio')
  return (
    <>
      <p>
        A ilustração informa e também cria clima. A linha oficial de ilustrações do Ant Design se chama <b>HiTu</b>, com
        cores inspiradas na paleta do sistema, porém mais vivas. Os arquivos dela não são copiados aqui.
      </p>

      <Section title="O que vem no pacote">
        <p>Estas fazem parte do antd e aparecem em Empty e Result.</p>
        <Segmented options={[...options]} value={which} onChange={setWhich} />
        {which === 'Vazio' && <Empty image={Empty.PRESENTED_IMAGE_DEFAULT} description="Nada por aqui ainda" />}
        {which === 'Vazio simples' && <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nada por aqui ainda" />}
        {which === '403' && <Result status={403} title="403" subTitle="Você não tem acesso a esta página." />}
        {which === '404' && <Result status={404} title="404" subTitle="Não encontramos esta página." />}
        {which === '500' && <Result status={500} title="500" subTitle="O servidor falhou. Tente daqui a pouco." />}
      </Section>

      <Section title="Quando usar">
        <Points
          items={[
            'Estados vazios, erros e conclusões: onde a tela ficaria muda.',
            'Sempre com texto: a figura não substitui a explicação.',
            'Num mesmo produto, um só estilo de desenho.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/illustration' }

export default page
