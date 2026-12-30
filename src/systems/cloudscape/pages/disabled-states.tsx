import Button from '@cloudscape-design/components/button'
import Checkbox from '@cloudscape-design/components/checkbox'
import FormField from '@cloudscape-design/components/form-field'
import Input from '@cloudscape-design/components/input'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

type State = 'normal' | 'disabled' | 'readOnly'

const states = [
  ['normal', 'Normal'],
  ['disabled', 'Desativado'],
  ['readOnly', 'Somente leitura'],
] as [State, string][]

function Page() {
  const [state, setState] = useState<State>('normal')
  const [name, setName] = useState('pedidos')
  const [encrypted, setEncrypted] = useState(true)
  const locked = { disabled: state === 'disabled', readOnly: state === 'readOnly' }

  return (
    <>
      <p>
        <b>Desativado</b>: não dá para interagir agora. <b>Somente leitura</b>: o valor precisa ser visto, mas não
        alterado.
      </p>

      <Section title="Compare">
        <Segmented label="Estado" value={state} options={states} onChange={setState} />
        <div className="demo">
          <div className="cs-field">
            <SpaceBetween size="m">
              <FormField label="Nome da fila">
                <Input value={name} onChange={({ detail }) => setName(detail.value)} {...locked} />
              </FormField>
              <Checkbox checked={encrypted} onChange={({ detail }) => setEncrypted(detail.checked)} {...locked}>
                Cifrar mensagens
              </Checkbox>
              <Button disabled={state !== 'normal'} disabledReason={state === 'normal' ? undefined : 'Essa ação está disponível para quem é dono da fila.'}>
                Esvaziar fila
              </Button>
            </SpaceBetween>
          </div>
        </div>
        <p>Com o botão desativado, passe o ponteiro ou o foco sobre ele para ler o motivo.</p>
      </Section>

      <Section title="Quando usar cada um">
        <Table
          head={['Caso', 'Use']}
          rows={[
            ['Falta concluir um passo para liberar', 'desativado'],
            ['Ver sem editar, mas o valor vai junto no envio', 'somente leitura'],
            ['Tela de revisão, só para conferir', 'texto comum'],
            ['Nunca vai poder ser ativado', 'não mostre'],
          ]}
        />
      </Section>

      <Section title="Dizer o motivo">
        <Points
          items={[
            'Motivo curto vai numa dica: botões, itens de menu e de lista, abas, controle segmentado e datas.',
            'Motivo longo vai em texto de apoio ou alerta.',
            'Uma frase diz o que está indisponível e por quê; a segunda, se precisar, como resolver.',
            'Nada clicável dentro da dica.',
            'Não desative o botão de enviar o formulário: valide e mostre os erros.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/disabled-and-read-only-states/' }

export default page
