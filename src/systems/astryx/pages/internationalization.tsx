import { Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        Os componentes têm textos próprios (botões de fechar, avisos, nomes para leitor de tela). Sem configuração saem
        em inglês; o InternationalizationProvider troca o idioma, e há um catálogo pronto em português do Brasil, usado
        em toda esta pasta.
      </p>

      <Section title="Ligar o português">
        <Snippet
          code={`import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import ptBR from '@astryxdesign/core/locales/pt-BR.generated.js';

<InternationalizationProvider locale="pt-BR" messages={{'pt-BR': ptBR}}>
  <App />
</InternationalizationProvider>`}
        />
      </Section>

      <Section title="Direita para a esquerda">
        <Points
          items={[
            'A direção vem do idioma (árabe, hebraico, persa, urdu), mas é você quem põe dir="rtl" no elemento: os componentes se espelham a partir dele.',
            'Para um trecho só, envolva-o num provedor com dir="rtl" e um elemento com o mesmo atributo.',
            'No seu CSS, use propriedades lógicas (margin-inline-start) no lugar de left e right.',
          ]}
        />
      </Section>

      <Section title="Testar traduções">
        <p>
          O catálogo <code>pseudo</code> envolve cada texto em ⟦…⟧ e acentua as letras: o que aparecer sem isso está fixo
          no código, e textos mais longos revelam leiautes apertados.
        </p>
      </Section>

      <Section title="De quem é cada texto">
        <Table
          head={['Texto', 'Quem traduz']}
          rows={[
            ['Fechar, próxima página, avisos internos', 'O catálogo do Astryx'],
            ['Rótulos, títulos, mensagens de erro', 'A sua aplicação'],
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://astryx.atmeta.com/docs/internationalization' }

export default page
