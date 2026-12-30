import { TextInput } from '@astryxdesign/core/TextInput'
import { Button } from '@astryxdesign/core/Button'
import { useState } from 'react'
import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  const [name, setName] = useState('')
  return (
    <>
      <p>
        O projeto se descreve como um conjunto de componentes acessíveis, e a documentação de cada um traz o que cabe à
        biblioteca e o que fica com quem usa. A página de acessibilidade abaixo reúne essas pistas: não há, na
        documentação lida, uma declaração de conformidade do sistema todo.
      </p>

      <Section title="O que já vem">
        <Cards
          items={[
            { title: 'Foco visível', text: 'Um só anel de teclado para todo o sistema: 2px na cor de destaque, afastado 3px.' },
            { title: 'Movimento reduzido', text: 'Com a preferência ligada, os componentes esmaecem em até 200 ms em vez de deslocar.' },
            { title: 'Padrões da WAI-ARIA', text: 'Diálogo de alerta, trilha de navegação e itens recolhíveis seguem os padrões do guia ARIA APG.' },
            { title: 'Direção e idioma', text: 'Espelhamento em idiomas da direita para a esquerda e textos internos traduzidos.' },
          ]}
        />
      </Section>

      <Section title="Experimente com o teclado">
        <p>Use Tab para passar pelo campo e pelos botões e observe o anel.</p>
        <div style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'end', flexWrap: 'wrap' }}>
          <TextInput label="Nome" value={name} onChange={setName} />
          <Button label="Salvar" variant="primary" />
          <Button label="Cancelar" />
        </div>
      </Section>

      <Section title="O que fica com você">
        <Points
          items={[
            'Rótulo em todo campo (pode ficar oculto, mas existe) e nome em todo botão só com ícone.',
            'Estado nunca só pela cor: junte ícone, texto ou forma. StatusDot sozinho não basta.',
            'Títulos sem pular níveis; accessibilityLevel separa o tamanho visual do nível no documento.',
            'Banner não anuncia sozinho: anuncie o resultado de uma ação assíncrona no momento em que ele chega.',
            'Testar o conjunto da tela: componentes acessíveis não garantem uma página acessível.',
          ]}
        />
      </Section>

      <Section title="Contraste (WCAG 2.2)">
        <Table
          head={['Critério', 'Mínimo', 'Vale para']}
          rows={[
            ['1.4.3 Texto', '4,5:1 (3:1 para texto grande)', 'Texto e texto em imagem'],
            ['1.4.11 Não textual', '3:1', 'O que é preciso ver para identificar um controle ou seu estado'],
          ]}
        />
        <p>Ao mudar cores no tema, confira nos dois modos.</p>
      </Section>

      <Section title="Tamanho do texto">
        <p>
          No Safari do iPhone, os temas acompanham o tamanho de texto escolhido nos ajustes do aparelho; no Android, a
          escala de fonte do sistema, onde o navegador informa. Controles de altura fixa podem cortar texto nos tamanhos
          de acessibilidade: teste.
        </p>
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://github.com/meta/astryx/tree/main/docs/design' }

export default page
