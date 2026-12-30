import { Button, ProgressBar, ProgressCircle, Skeleton, Text } from '@react-spectrum/s2'
import { useEffect, useState } from 'react'
import { Points, Section, Table } from '../../page'
import type { PageDoc } from '../../types'
import { Live } from '../demo'

function Upload() {
  const [value, setValue] = useState<number | null>(null)
  const running = value !== null && value < 100

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setValue((v) => Math.min(100, (v ?? 0) + 10)), 300)
    return () => clearTimeout(id)
  }, [running, value])

  return (
    <Live className="sp-col">
      <ProgressBar label={value === 100 ? 'Envio concluído' : 'Enviando…'} value={value ?? 0} />
      <Button variant="secondary" isDisabled={running} onPress={() => setValue(0)}>
        Enviar arquivo
      </Button>
    </Live>
  )
}

function Content() {
  const [loading, setLoading] = useState(true)
  return (
    <Live className="sp-col">
      <Skeleton isLoading={loading}>
        <Text>Campanha de inverno: 24 fotos, atualizada há 2 dias.</Text>
      </Skeleton>
      <Button variant="secondary" onPress={() => setLoading(!loading)}>
        {loading ? 'Terminar de carregar' : 'Carregar de novo'}
      </Button>
    </Live>
  )
}

function Page() {
  return (
    <>
      <p>Espera sem sinal parece defeito. O indicador certo depende do quanto se sabe sobre ela e do espaço disponível.</p>

      <Section title="Qual usar">
        <Table
          head={['Situação', 'Use']}
          rows={[
            ['Dá para medir o quanto falta', 'ProgressBar ou ProgressCircle com value.'],
            ['Não dá para medir', 'Os mesmos, com isIndeterminate.'],
            ['Faixa baixa: tabela, cartão, janela de carregamento', 'ProgressBar.'],
            ['Uma área ou página inteira, ou um canto apertado', 'ProgressCircle.'],
            ['O formato do que vem já é conhecido', 'Skeleton.'],
            ['A ação de um botão', 'O próprio botão, com isPending.'],
          ]}
        />
      </Section>

      <Section title="Com medida">
        <Upload />
      </Section>

      <Section title="Sem medida">
        <Live>
          <ProgressCircle isIndeterminate aria-label="Carregando" />
          <Button variant="secondary" isPending>
            Salvar
          </Button>
        </Live>
      </Section>

      <Section title="O formato do conteúdo">
        <Content />
      </Section>

      <Section title="Boas práticas">
        <Points
          items={[
            'Termine o rótulo em andamento com reticências.',
            'Toda animação em repetição precisa de um limite; ao chegar nele, troque por uma mensagem com o próximo passo.',
            'Movimento que passa de 5 segundos deve poder ser pausado ou ocultado.',
            'Com movimento reduzido, o estado continua claro por texto.',
            'Um indicador por área, não um em cada item.',
          ]}
        />
      </Section>
    </>
  )
}

const page: PageDoc = { Page, source: 'https://spectrum.adobe.com/foundations/motion/motion-accessibility' }

export default page
