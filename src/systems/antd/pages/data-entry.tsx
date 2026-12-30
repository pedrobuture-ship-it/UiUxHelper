import { Checkbox, Flex, Radio, Select, Slider, Switch } from 'antd'
import { useState } from 'react'
import { Points, Range, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const cities = ['Curitiba', 'Londrina', 'Maringá', 'Cascavel', 'Ponta Grossa', 'Guarapuava', 'Toledo', 'Umuarama', 'Paranaguá']

function Page() {
  const [count, setCount] = useState(3)
  const options = cities.slice(0, count)

  return (
    <>
      <p>
        Para incluir, mudar ou apagar informação. Rótulo na linguagem de quem usa, bons valores padrão, dica de formato e,
        para dado sensível, o motivo do pedido.
      </p>

      <Section title="Quantas opções há?">
        <Range label="Opções" value={count} min={2} max={9} onChange={setCount} />
        {count < 5 ? (
          <Radio.Group key="radio" aria-label="Cidade" options={options} defaultValue={options[0]} />
        ) : (
          <Select key="select" aria-label="Cidade" style={{ width: 220 }} options={options.map((value) => ({ value }))} defaultValue={options[0]} />
        )}
        <p>Até cinco, opções à vista (Radio) permitem comparar. Acima disso, uma lista suspensa (Select).</p>
      </Section>

      <Section title="Escolha o controle">
        <Table
          head={['Controle', 'Exemplo', 'Quando']}
          rows={[
            ['Checkbox', <Checkbox defaultChecked>Aceito</Checkbox>, 'Vários valores, ou um sim/não que se confirma com um botão.'],
            ['Switch', <Switch aria-label="Notificações" defaultChecked />, 'Liga e desliga com efeito imediato.'],
            ['Slider', <Flex style={{ width: 160 }}><Slider aria-label="Volume" defaultValue={40} style={{ flex: 1 }} /></Flex>, 'Intensidade ou grau, sem exigir o número exato.'],
            ['Transfer', '—', 'Mover itens entre duas colunas.'],
            ['DatePicker', '—', 'Escolher data ou período olhando o calendário.'],
          ]}
        />
      </Section>

      <Section title="Envio de arquivos">
        <Points
          items={[
            'Um clique para um arquivo sem prévia; miniaturas para imagens; área de arrastar para vários.',
            'Diga formatos e tamanho máximo antes, e mostre o andamento.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://ant.design/docs/spec/data-entry' }

export default page
