import { Button, Popover, Tooltip } from '@patternfly/react-core'
import { RhUiCopyIcon, RhUiQuestionMarkCircleIcon, RhUiTrashIcon } from '@patternfly/react-icons'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Compare } from '../../usage'

const tip = (content: string, label: string, Glyph: typeof RhUiCopyIcon) => (
  <Tooltip content={content}>
    <Button variant="plain" aria-label={label} icon={<Glyph />} />
  </Tooltip>
)

function Page() {
  return (
    <>
      <p>
        A dica é um texto curto que aparece ao passar o mouse ou focar pelo teclado. Serve para o que <b>ajuda, mas não é
        essencial</b>.
      </p>

      <Section title="Não repita o que já se vê">
        <Compare
          good={{
            caption: 'Acrescenta informação (passe o mouse).',
            node: (
              <Tooltip content="Cria uma cópia com as mesmas permissões.">
                <Button variant="secondary">Duplicar</Button>
              </Tooltip>
            ),
          }}
          bad={{
            caption: 'Repete o rótulo (passe o mouse).',
            node: (
              <Tooltip content="Duplicar">
                <Button variant="secondary">Duplicar</Button>
              </Tooltip>
            ),
          }}
        />
      </Section>

      <Section title="Ícones">
        <p>Ícone sem rótulo pede dica, e o mesmo ícone leva sempre o mesmo texto.</p>
        <div style={{ display: 'flex', gap: 8 }}>
          {tip('Copiar', 'Copiar', RhUiCopyIcon)}
          {tip('Excluir', 'Excluir', RhUiTrashIcon)}
        </div>
      </Section>

      <Section title="Interrogação pede popover">
        <Popover headerContent="Projeto" bodyContent="Um projeto agrupa recursos e permissões de uma equipe.">
          <Button variant="plain" aria-label="O que é um projeto?" icon={<RhUiQuestionMarkCircleIcon />} />
        </Popover>
      </Section>

      <Section title="Escrita">
        <Table
          head={['Faça', 'Não faça']}
          rows={[
            ['Curto e claro.', 'Explicação longa.'],
            ['Ponto final em frases completas.', 'Ponto em fragmentos.'],
            ['Só o que é extra.', 'Informação crítica.'],
          ]}
        />
      </Section>

      <Section title="Tour de apresentação">
        <Points
          items={[
            'Fale do que a pessoa vai conseguir fazer, não de como a novidade funciona.',
            'Converse, como quem está ao lado.',
            'Sem “estamos muito animados”: diga o que mudou e convide a explorar.',
            'Dê a opção de começar ou deixar para depois.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://www.patternfly.org/content-design/writing-guides/tooltips' }

export default page
