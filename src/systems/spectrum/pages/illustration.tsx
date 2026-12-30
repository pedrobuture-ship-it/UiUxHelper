import { Content, Heading, IllustratedMessage } from '@react-spectrum/s2'
import GCloudUpload from '@react-spectrum/s2/illustrations/gradient/generic1/CloudUpload'
import CloudUpload from '@react-spectrum/s2/illustrations/linear/CloudUpload'
import { useState } from 'react'
import { Cards, Points, Section, Segmented, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Page() {
  const [kind, setKind] = useState<'linear' | 'gradient'>('linear')
  const [size, setSize] = useState<'S' | 'M' | 'L'>('M')
  const Art = kind === 'linear' ? CloudUpload : GCloudUpload

  return (
    <>
      <p>
        As ilustrações do Spectrum 2 falam a mesma língua dos ícones: formas arredondadas e composições simples. A biblioteca traz as duas famílias; a galeria
        está no componente <b>Ilustrações</b>.
      </p>

      <Section title="Experimente">
        <Segmented label="Estilo" value={kind} options={[['linear', 'Linear'], ['gradient', 'Com degradê']]} onChange={setKind} />
        <Segmented label="Tamanho" value={size} options={[['S', 'P'], ['M', 'M'], ['L', 'G']]} onChange={setSize} />
        <Live className="sp-col">
          <IllustratedMessage key={`${kind}-${size}`} size={size}>
            <Art />
            <Heading>Envie seus arquivos</Heading>
            <Content>Arraste para cá ou escolha no computador.</Content>
          </IllustratedMessage>
        </Live>
      </Section>

      <Section title="Dois estilos">
        <Cards
          items={[
            { title: 'Linear', text: 'De uma cor (cinza 800), se integra à tela e pede pouca atenção. É o de telas vazias, erros e conjuntos de cartões.' },
            { title: 'Com degradê', text: 'Colorido e alegre, pede muita atenção. Para convidar a uma ação de valor, como enviar ou começar um projeto.' },
          ]}
        />
      </Section>

      <Section title="Tamanhos">
        <Table head={['Tamanho', 'Medida', 'Uso']} rows={[['P', '48 × 48 px', 'Comum'], ['M', '96 × 96 px', 'O mais indicado na maioria dos casos'], ['G', '160 × 160 px', 'Menos usado']]} />
      </Section>

      <Section title="Regras">
        <Points
          items={[
            'Não desenhe ilustrações próprias nem altere as do sistema.',
            'Não redimensione nem recolora as lineares: o traço foi feito para aqueles tamanhos.',
            'No máximo uma ilustração com degradê por tela.',
            'Erro e mensagem crítica: só a linear. As cores do degradê podem ser lidas como estado, e o tom é animado demais.',
            'As cores do degradê seguem a categoria de produto da Adobe; não sirvem como cores de sucesso, atenção ou erro.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/icons-and-illustrations/illustration' }

export default page
