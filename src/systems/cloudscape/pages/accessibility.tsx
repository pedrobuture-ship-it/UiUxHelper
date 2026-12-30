import Button from '@cloudscape-design/components/button'
import StatusIndicator from '@cloudscape-design/components/status-indicator'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [view, setView] = useState<'Cor e texto' | 'Só cor'>('Cor e texto')
  const withText = view === 'Cor e texto'

  return (
    <>
      <p>
        Os componentes trazem marcação semântica e ARIA, mas a acessibilidade da tela depende também de <b>como são usados</b>:
        rótulos no idioma certo, ordem de foco e contraste das cores que você acrescentar.
      </p>

      <Section title="Quatro princípios (WCAG)">
        <Cards
          items={[
            { title: 'Perceptível', text: 'A informação pode ser percebida de mais de uma forma, com alternativas em texto.' },
            { title: 'Operável', text: 'Tudo funciona pelo teclado e por outras formas de entrada.' },
            { title: 'Compreensível', text: 'Texto legível e comportamento previsível.' },
            { title: 'Robusto', text: 'Funciona com diferentes navegadores e tecnologias assistivas.' },
          ]}
        />
      </Section>

      <Section title="Cor nunca sozinha">
        <Segmented label="Estados mostrados com" value={view} options={['Cor e texto', 'Só cor']} onChange={setView} />
        <div className="demo">
          <SpaceBetween direction="horizontal" size="l">
            <StatusIndicator type="success">{withText ? 'Ativa' : ''}</StatusIndicator>
            <StatusIndicator type="error">{withText ? 'Falhou' : ''}</StatusIndicator>
            <StatusIndicator type="stopped">{withText ? 'Parada' : ''}</StatusIndicator>
          </SpaceBetween>
        </div>
      </Section>

      <Section title="O que conferir">
        <Table
          head={['Ponto', 'Cuidado']}
          rows={[
            ['Contraste', 'Texto sobre fundos, imagens e botões precisa se distinguir; use os tokens de cor e uma ferramenta de contraste.'],
            ['Interativos', 'Mudam de aparência ao passar o mouse, focar ou tocar.'],
            ['Aninhamento', 'Não coloque um controle dentro de outro.'],
            ['Navegação', 'Consistente entre as páginas.'],
            ['Formulários', 'Todo campo com rótulo ligado a ele.'],
          ]}
        />
      </Section>

      <Section title="Foco">
        <p>Mova o foco só quando isso ajudar; na dúvida, deixe seguir a ordem do documento.</p>
        <Points
          items={[
            'Poupe teclas: numa barra de abas, um Tab entra e as setas trocam de aba.',
            'Ao abrir algo que pede atenção, leve o foco até lá; ao fechar, devolva a um lugar lógico.',
            'Se o item focado sumir, como numa linha excluída, escolha o próximo ponto.',
          ]}
        />
        <div className="demo">
          <SpaceBetween direction="horizontal" size="xs">
            <Button>Primeiro</Button>
            <Button>Segundo</Button>
            <Button variant="primary">Terceiro</Button>
          </SpaceBetween>
        </div>
        <p>Use Tab e Shift+Tab para ver o contorno de foco.</p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/core-principles/accessibility/' }

export default page
