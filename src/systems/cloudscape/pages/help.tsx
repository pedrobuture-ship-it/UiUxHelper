import Box from '@cloudscape-design/components/box'
import Button from '@cloudscape-design/components/button'
import FormField from '@cloudscape-design/components/form-field'
import HelpPanel from '@cloudscape-design/components/help-panel'
import Input from '@cloudscape-design/components/input'
import Link from '@cloudscape-design/components/link'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { Cards, Points, Section } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [open, setOpen] = useState(false)
  const [days, setDays] = useState('4')
  const [vote, setVote] = useState<'up' | 'down'>()

  return (
    <>
      <p>
        A ajuda responde <b>o que é isto</b>, <b>por que importa</b> e <b>como decidir</b>, em degraus: a pessoa só
        avança quando precisa de mais.
      </p>

      <Section title="Experimente">
        <div className="demo" onClickCapture={(e) => (e.target as Element).closest('a[href]') && e.preventDefault()}>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'start' }}>
            <div className="cs-field">
              <FormField
                label="Retenção em dias"
                info={
                  <Link variant="info" onFollow={() => setOpen(!open)}>
                    Info
                  </Link>
                }
                description="Quanto tempo uma mensagem espera antes de ser descartada."
                constraintText="De 1 a 14 dias."
              >
                <Input type="number" value={days} onChange={({ detail }) => setDays(detail.value)} />
              </FormField>
            </div>
            {open && (
              <div style={{ flex: '1 1 260px', minWidth: 0 }}>
                <HelpPanel header={<h2>Retenção</h2>} footer={<Link external externalIconAriaLabel="abre em outra aba" href="#">Saiba mais sobre filas</Link>}>
                  <p>Valores altos dão mais tempo para recuperar um consumidor parado, mas podem aumentar o custo.</p>
                </HelpPanel>
                <Button variant="link" onClick={() => setOpen(false)}>
                  Fechar ajuda
                </Button>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section title="Os degraus">
        <Cards
          items={[
            { title: 'Na tela', text: 'Títulos, descrições, texto de exemplo, limites e erros.' },
            { title: 'No painel de ajuda', text: 'Aberto por um link “Info” junto de um título ou rótulo.' },
            { title: 'Na documentação', text: 'Links para saber mais, que abrem em outra aba.' },
          ]}
        />
      </Section>

      <Section title="Primeiros passos">
        <Points
          items={[
            'Mostre o suficiente para cada momento e revele o resto aos poucos.',
            'Ajude sem travar o caminho.',
            'Tutoriais práticos acompanham o fluxo real, passo a passo, até um objetivo.',
          ]}
        />
      </Section>

      <Section title="Pedir retorno">
        <div className="demo">
          <SpaceBetween direction="horizontal" size="xs" alignItems="center">
            <b>Esta página ajudou?</b>
            <Button iconName={vote === 'up' ? 'thumbs-up-filled' : 'thumbs-up'} ariaLabel="Ajudou" disabled={vote !== undefined} onClick={() => setVote('up')} />
            <Button iconName={vote === 'down' ? 'thumbs-down-filled' : 'thumbs-down'} ariaLabel="Não ajudou" disabled={vote !== undefined} onClick={() => setVote('down')} />
            <Box color="text-status-success">
              <span aria-live="polite">{vote ? 'Obrigado, registramos sua opinião.' : ''}</span>
            </Box>
          </SpaceBetween>
        </div>
        <p>Pergunta curta, dois sentidos, e um campo para detalhar só quando fizer falta.</p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/patterns/general/help-system/' }

export default page
