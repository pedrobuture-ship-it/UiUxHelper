import { Avatar, Card, CardPreview, Content, Image, Skeleton, Text } from '@react-spectrum/s2'
import { line, propTable } from '../../code'
import { bool } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { art } from '../demo'
import { example } from '../kit'

function Profile({ loading }: { loading: boolean }) {
  return (
    <Skeleton isLoading={loading}>
      <Card size="S">
        <CardPreview>
          <Image src={art(4)} alt="" />
        </CardPreview>
        <Content>
          <Text slot="title">Ateliê da Praça</Text>
          <Text slot="description">Cerâmica e gravura, aberto aos sábados.</Text>
        </Content>
      </Card>
    </Skeleton>
  )
}

const doc: ComponentDoc = {
  controls: [bool('isLoading', 'Carregando', true)],
  Preview: ({ values }) => <Profile loading={values.isLoading as boolean} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Skeleton troca o conteúdo por <b>formas no mesmo lugar</b> enquanto carrega: a página não pula quando os dados chegam.
        </>
      }
      sections={[
        {
          title: 'Envolver o conteúdo real',
          good: { caption: 'O próprio cartão vira esqueleto, com o mesmo tamanho.', node: <Profile loading /> },
          bad: {
            caption: 'Um esqueleto que não se parece com o que virá engana.',
            node: (
              <Skeleton isLoading>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Avatar alt="" />
                  <Text>Carregando</Text>
                </div>
              </Skeleton>
            ),
          },
        },
      ]}
      tips={['Passe dados provisórios com tamanho parecido com o dos reais.', 'Para ações (salvar, enviar), use ProgressCircle ou o isPending do botão.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Card', 'Content', 'Skeleton', 'Text'],
      body: [
        { key: 'isLoading', text: v.isLoading ? '<Skeleton isLoading>' : '<Skeleton isLoading={false}>' },
        line('  <Card size="S">'),
        line('    <Content>'),
        line('      <Text slot="title">Ateliê da Praça</Text>'),
        line('      <Text slot="description">Cerâmica e gravura, aberto aos sábados.</Text>'),
        line('    </Content>'),
        line('  </Card>'),
        line('</Skeleton>'),
      ],
    }),
  props: propTable<React.ComponentProps<typeof Skeleton>>()([
    { name: 'isLoading', type: 'boolean', default: '—', description: 'Mostra o esqueleto.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'O conteúdo verdadeiro, com dados provisórios.' },
  ]),
}

export default doc
