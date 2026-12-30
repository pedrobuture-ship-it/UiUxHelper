import { Button, Input } from 'tdesign-react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'

function Page() {
  return (
    <>
      <p>
        O TDesign <b>não publica um guia de acessibilidade</b>. O que a documentação de design afirma é uma meta de
        contraste: texto e ícones com pelo menos <b>4,5:1</b> (nível AA), no tema claro e no escuro. O resto desta página é
        orientação geral para quem usa a biblioteca, não uma promessa dela.
      </p>

      <Section title="O que a documentação pede">
        <Table
          head={['Assunto', 'Orientação']}
          rows={[
            ['Contraste do texto', '4,5:1 ou mais, nos dois temas.'],
            ['Cores de texto', 'Quatro níveis por opacidade: principal, secundário, marcador de campo e desativado.'],
            ['Modo escuro', 'Mesma hierarquia do claro, sem cores muito saturadas.'],
            ['Movimento', 'A informação precisa continuar clara sem a animação.'],
          ]}
        />
      </Section>

      <Section title="Confira você mesmo">
        <p>
          Nem todo componente responde ao teclado do mesmo jeito. Aperte <kbd>Tab</kbd> a partir do campo abaixo e veja o que
          recebe foco e se ele é visível.
        </p>
        <div className="row">
          <div className="td-field">
            <Input label="Nome" placeholder="Clique e use o Tab" />
          </div>
          <Button theme="primary">Enviar</Button>
          <Button variant="outline">Cancelar</Button>
        </div>
      </Section>

      <Section title="Antes de publicar">
        <Points
          items={[
            'Percorra o fluxo inteiro só com o teclado.',
            'Teste com um leitor de tela: a biblioteca não garante nomes e papéis em tudo.',
            'Dê rótulo (aria-label) a botões que só têm ícone.',
            'Não use só a cor para dizer erro ou sucesso: escreva o motivo.',
            'Aumente o zoom para 200% e veja se nada some.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://tdesign.tencent.com/design/fonts' }

export default page
