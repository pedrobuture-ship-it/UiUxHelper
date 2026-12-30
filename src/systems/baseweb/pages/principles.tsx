import { Cards, Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

const Page = () => (
  <>
    <p>
      Base Web é a biblioteca React que põe em prática a linguagem de design da Uber, a Base. Ela serve a dois públicos:
      quem quer <b>usar pronta</b> e quem quer <b>partir dela</b> para criar o próprio sistema.
    </p>

    <Section title="Dois jeitos de usar">
      <Cards
        items={[
          { title: 'Construir um aplicativo', text: 'Use os componentes como vêm. Menos ajustes hoje, atualizações mais fáceis amanhã.' },
          { title: 'Construir um sistema', text: 'Troque o tema e, quando não bastar, partes dos componentes com overrides.' },
        ]}
      />
    </Section>

    <Section title="Ideias que se repetem">
      <Cards
        items={[
          { title: 'Tema no centro', text: 'Cor, espaço e texto vêm de um só objeto. Trocá-lo muda tudo de uma vez.' },
          { title: 'Tudo é ajustável', text: 'Cada peça interna de um componente pode ser alcançada, sem copiar o código dele.' },
          { title: 'Dois modos de estado', text: 'O componente comum é controlado por você; a versão Stateful cuida do próprio estado.' },
          { title: 'Acesso para todos', text: 'Teclado, foco e papéis ARIA já vêm montados.' },
        ]}
      />
    </Section>

    <Section title="Controlado ou não">
      <Table
        head={['Você quer', 'Use']}
        rows={[
          ['Guardar o valor, validar, enviar', <><code>Input</code>, <code>Popover</code>, <code>Select</code></>],
          ['Só que funcione, sem estado seu', <><code>StatefulInput</code>, <code>StatefulPopover</code>, <code>StatefulSelect</code></>],
        ]}
      />
    </Section>

    <Section title="O que esperar do projeto">
      <Points
        items={[
          'É feito pela Uber para a Uber: as prioridades seguem os produtos dela, e nem toda sugestão entra.',
          'Uma versão principal por ano, em geral perto de setembro, com ferramentas que ajudam a migrar.',
          'Mudança de cor não conta como quebra: pode vir numa versão menor.',
          'O que começa com Unstable_ pode mudar ou sumir sem aviso.',
          'Só a versão mais nova recebe correções.',
        ]}
      />
    </Section>
  </>
)

const doc: PageDoc = { Page, source: 'https://baseweb.design/getting-started/learn/' }
export default doc
