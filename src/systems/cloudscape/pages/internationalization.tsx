import DatePicker from '@cloudscape-design/components/date-picker'
import FormField from '@cloudscape-design/components/form-field'
import Pagination from '@cloudscape-design/components/pagination'
import Toggle from '@cloudscape-design/components/toggle'
import BreadcrumbGroup from '@cloudscape-design/components/breadcrumb-group'
import SpaceBetween from '@cloudscape-design/components/space-between'
import { useState } from 'react'
import { Points, Section, Segmented, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

const code = `import { I18nProvider } from '@cloudscape-design/components/i18n'
import messages from '@cloudscape-design/components/i18n/messages/all.pt-BR'

<I18nProvider locale="pt-BR" messages={[messages]}>
  <App />
</I18nProvider>`

function Page() {
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr')

  return (
    <>
      <p>
        Os componentes têm centenas de textos próprios, visíveis ou só para leitores de tela. O <b>I18nProvider</b> os traz
        traduzidos, incluindo português do Brasil, e não sobrescreve o que você passar nas propriedades.
      </p>

      <Section title="Como ligar">
        <Snippet code={code} />
        <p>Sem a propriedade <code>locale</code>, vale o atributo <code>lang</code> da página.</p>
      </Section>

      <Section title="Direita para a esquerda">
        <p>A direção é herdada do elemento com o atributo <code>dir</code>; os componentes se espelham sozinhos.</p>
        <Segmented label="Direção" value={direction} options={[['ltr', 'Esquerda para direita'], ['rtl', 'Direita para esquerda']]} onChange={setDirection} />
        <div className="demo" dir={direction} onClickCapture={(e) => (e.target as Element).closest('a') && e.preventDefault()}>
          <SpaceBetween size="m">
            <BreadcrumbGroup items={[{ text: 'Início', href: '#' }, { text: 'Filas', href: '#' }, { text: 'pedidos', href: '#' }]} />
            <Toggle checked onChange={() => {}}>
              Notificações
            </Toggle>
            <FormField label="Data">
              <DatePicker value="2026-03-10" onChange={() => {}} />
            </FormField>
            <Pagination currentPageIndex={2} pagesCount={5} />
          </SpaceBetween>
        </div>
      </Section>

      <Section title="Espelhar ou não">
        <Table
          head={['Espelha', 'Não espelha']}
          rows={[
            ['Ordem e alinhamento', 'Texto que não se traduz, como nomes de produto'],
            ['Setas e ícones de direção', 'Código, números e endereços de e-mail'],
            ['Trilhas e paginação', 'Desenhos de objetos, como a lupa'],
          ]}
        />
      </Section>

      <Section title="No seu CSS">
        <Points
          items={[
            'Use propriedades lógicas (margin-inline-start, border-block-end) no lugar de esquerda, direita, cima e baixo.',
            'Teste a interface nas duas direções, de preferência com quem lê um idioma da direita para a esquerda.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://cloudscape.design/foundation/core-principles/bidirectionality/' }

export default page
