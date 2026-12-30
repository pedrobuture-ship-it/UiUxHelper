import { ActionButton, Button, Text } from '@react-spectrum/s2'
import Add from '@react-spectrum/s2/icons/Add'
import Delete from '@react-spectrum/s2/icons/Delete'
import Edit from '@react-spectrum/s2/icons/Edit'
import { Cards, Points, Section, Snippet, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'
import { token } from '../tokens'

const code = `import { Button, Text } from '@react-spectrum/s2'
import Edit from '@react-spectrum/s2/icons/Edit'
import { iconStyle } from '@react-spectrum/s2/style' with { type: 'macro' }

<Button>
  <Edit />
  <Text>Editar</Text>
</Button>

// solto na tela: com nome e estilo próprios
<Edit aria-label="Editável" styles={iconStyle({ size: 'L', color: 'informative' })} />`

function Page() {
  return (
    <>
      <p>
        Os ícones do Spectrum 2 são de <b>contorno</b>, com traço de 1,5 px e cantos arredondados, quase sempre de uma cor só. Vêm no pacote da biblioteca, um
        módulo por ícone; a galeria está no componente <b>Ícones</b>.
      </p>

      <Section title="Dois tipos">
        <Cards
          items={[
            { title: 'De trabalho (workflow)', text: 'Metáforas em que a pessoa clica para navegar e mexer em objetos. Um tamanho e um estilo por plataforma.' },
            { title: 'De interface (UI)', text: 'Peças de um componente, como setas e o X. Não são metáforas: mostram como interagir, e têm vários tamanhos.' },
          ]}
        />
      </Section>

      <Section title="Com rótulo">
        <p>Ao lado de um ícone, o texto usa peso Medium, para equilibrar com o traço.</p>
        <Live>
          <Button variant="secondary">
            <Add />
            <Text>Novo projeto</Text>
          </Button>
          <ActionButton>
            <Edit />
            <Text>Editar</Text>
          </ActionButton>
          <ActionButton aria-label="Excluir">
            <Delete />
          </ActionButton>
        </Live>
        <Snippet code={code} />
      </Section>

      <Section title="Tamanhos dos ícones de trabalho">
        <Table
          head={['Token', 'Computador', 'Celular']}
          rows={['50', '75', '100', '200', '300'].map((s) => [<code>workflow-icon-size-{s}</code>, token(`workflow-icon-size-${s}`), token(`workflow-icon-size-${s}`, 'light', 'mobile')])}
        />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Use o ícone como veio: não monte combinações próprias de ícone e selo.',
            'Prefira o modificador de contorno; o selo cheio só nos símbolos que já vêm assim.',
            'Ícone de estado usa a cor semântica e a metáfora que combina com ela.',
            'Ícone sozinho precisa de nome para o leitor de tela.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/icons-and-illustrations/using-icons' }

export default page
