import Alert from '@cloudscape-design/components/alert'
import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import FormField from '@cloudscape-design/components/form-field'
import Input from '@cloudscape-design/components/input'
import Link from '@cloudscape-design/components/link'
import Modal from '@cloudscape-design/components/modal'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { useModalRoot } from '../context'

type Level = 'one' | 'simple' | 'extra'

const levels = [
  ['one', 'Um clique'],
  ['simple', 'Confirmação simples'],
  ['extra', 'Confirmação extra'],
] as [Level, string][]

const rules = ['prefixo pedidos/', 'prefixo faturas/']

function Page() {
  const [level, setLevel] = useState<Level>('one')
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [removed, setRemoved] = useState(false)
  const [deleted, setDeleted] = useState(false)
  const [root, rootNode] = useModalRoot()

  const extra = level === 'extra'
  const ready = !extra || text.trim().toLowerCase() === 'confirmar'
  const close = () => {
    setOpen(false)
    setText('')
  }

  return (
    <>
      <p>
        Quanto maior o estrago de um engano, <b>mais atrito</b> antes de excluir. O padrão tem três níveis, do clique
        único à confirmação por escrito.
      </p>

      <Section title="Experimente">
        <Segmented
          label="Nível"
          value={level}
          options={levels}
          onChange={(v) => {
            setLevel(v)
            setRemoved(false)
            setDeleted(false)
            close()
          }}
        />
        <div className="demo">
          {level === 'one' ? (
            <SpaceBetween size="xs">
              {rules.slice(0, removed ? 1 : 2).map((r, i) => (
                <SpaceBetween key={r} direction="horizontal" size="s" alignItems="center">
                  <span>Regra: {r}</span>
                  {i === 1 && <Button onClick={() => setRemoved(true)}>Remover</Button>}
                </SpaceBetween>
              ))}
              {removed && (
                <Box color="text-body-secondary">
                  Regra removida. <Button variant="inline-link" onClick={() => setRemoved(false)}>Desfazer</Button>
                </Box>
              )}
            </SpaceBetween>
          ) : (
            <SpaceBetween size="xs">
              <Button onClick={() => setOpen(true)}>Excluir fila</Button>
              <div aria-live="polite">{deleted ? <Box color="text-status-success">A fila pedidos foi excluída (de mentira).</Box> : null}</div>
            </SpaceBetween>
          )}
        </div>
        {rootNode}
        <Modal
          visible={open}
          modalRoot={root}
          onDismiss={close}
          closeAriaLabel="Fechar"
          header="Excluir fila"
          footer={
            <Box float="right">
              <SpaceBetween direction="horizontal" size="xs">
                <Button variant="link" onClick={close}>
                  Cancelar
                </Button>
                <Button
                  variant="primary"
                  disabled={!ready}
                  onClick={() => {
                    setDeleted(true)
                    close()
                  }}
                >
                  Excluir
                </Button>
              </SpaceBetween>
            </Box>
          }
        >
          <SpaceBetween size="m">
            <span>
              Excluir <b>permanentemente</b> a fila <b>pedidos</b>? Não dá para desfazer.
            </span>
            {extra ? (
              <>
                <Alert type="warning">As mensagens pendentes se perdem e os serviços que consomem a fila param de funcionar.</Alert>
                <FormField label="Para confirmar, escreva confirmar">
                  <Input value={text} onChange={({ detail }) => setText(detail.value)} placeholder="confirmar" />
                </FormField>
              </>
            ) : (
              <Alert type="info">O histórico de métricas da fila deixa de aparecer no painel.</Alert>
            )}
            <Link href="#" onFollow={(e) => e.preventDefault()}>
              Saiba mais sobre excluir filas
            </Link>
          </SpaceBetween>
        </Modal>
      </Section>

      <Section title="Qual nível?">
        <Table
          head={['', 'Um clique', 'Simples', 'Extra']}
          rows={[
            ['Gravidade', 'não afeta nada em uso', 'o recurso está em uso, mas não derruba outros', 'pode quebrar outras partes'],
            ['Quantidade', 'um', 'um ou vários não críticos', 'críticos ou com recursos ligados'],
            ['Refazer', 'barato e na hora', 'médio ou caro', 'caro'],
            ['Antes de excluir', 'nada', 'nada', 'pode exigir desativar algo'],
            ['Retorno', 'o item some', 'Flashbar ou Spinner', 'Flashbar ou Spinner'],
          ]}
        />
      </Section>

      <Section title="No modal">
        <Points
          items={[
            'Título: “Excluir” e o tipo do recurso.',
            'Diga o que será excluído, pelo nome ou pela quantidade, e que não há volta.',
            'Consequências: alerta informativo na confirmação simples, de atenção na extra.',
            'Na extra, a palavra de confirmação não diferencia maiúsculas; pré-requisitos travam o campo e o botão.',
            'Recurso de tabela nunca é excluído com um clique.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/resource-management/delete/' }

export default page
