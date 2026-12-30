import { ActionButton, Button, ToggleButton, ToggleButtonGroup } from '@react-spectrum/s2'
import { useState } from 'react'
import { Cards, Points, Section, Segmented } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Page() {
  const [mode, setMode] = useState<'one' | 'all'>('one')
  const all = mode === 'all'

  return (
    <>
      <p>
        <b>Hierarquia da atenção</b> é decidir o que a pessoa vê primeiro. É a ideia da hierarquia tipográfica levada para tudo que comunica: cor, preenchimento, elevação, movimento e texto. Respeitar a
        atenção é usar destaque com economia.
      </p>

      <Section title="Compare">
        <Segmented label="Destaque" value={mode} options={[['one', 'Um só'], ['all', 'Em tudo']]} onChange={setMode} />
        <Live>
          <ToggleButtonGroup aria-label="Área" isEmphasized={all} defaultSelectedKeys={['arte']}>
            <ToggleButton id="arte">Arte</ToggleButton>
            <ToggleButton id="revisao">Revisão</ToggleButton>
          </ToggleButtonGroup>
          {all ? <Button variant="premium">Salvar cópia</Button> : <ActionButton>Salvar cópia</ActionButton>}
          {all ? <Button variant="genai">Gerar variação</Button> : <ActionButton>Gerar variação</ActionButton>}
          <Button variant="accent">Compartilhar</Button>
        </Live>
        <p>{all ? 'Tudo chama ao mesmo tempo: a ação principal se perde.' : '“Compartilhar” é o passo seguinte, então é o único em destaque.'}</p>
      </Section>

      <Section title="Níveis">
        <Cards
          items={[
            { title: 'Alta', text: 'O foco do momento: ação oportuna e de maior efeito. Uma por página, ou um grupo só.' },
            { title: 'Média', text: 'Ajuda a se localizar e a agir: seleção atual, ações secundárias.' },
            { title: 'Baixa', text: 'Informação de apoio, que se mistura ao fundo até ser procurada.' },
          ]}
        />
      </Section>

      <Section title="Ferramentas">
        <Points
          items={[
            'Variante do botão: accent para a principal, secondary ou ActionButton para o resto.',
            'Seleção discreta por padrão; isEmphasized só quando há um objetivo claro.',
            'Elevação e cores de alto contraste, poucas e com motivo.',
            'Ilustração em gradiente chama mais que a de linhas.',
            'Quanto maior a mudança e a atenção que ela merece, mais o movimento pode durar.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/composition/attention-hierarchy' }

export default page
