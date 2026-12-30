import { Button, Empty, type EmptyProps } from 'antd'
import { jsx, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lines } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('image', 'Ilustração', 'default', [
      ['default', 'Grande', 'Para uma página ou um painel vazio.'],
      ['simple', 'Simples', 'Dentro de tabelas e listas.'],
    ]),
    txt('description', 'Texto', 'Nenhum pedido neste período'),
    bool('noText', 'Sem texto', false, { prop: 'description={false}' }),
    bool('action', 'Ação', true, { prop: 'children' }),
  ],
  Preview: ({ values: v }) => (
    <Empty
      image={v.image === 'simple' ? Empty.PRESENTED_IMAGE_SIMPLE : Empty.PRESENTED_IMAGE_DEFAULT}
      description={v.noText ? false : String(v.description)}
    >
      {v.action ? <Button type="primary">Registrar pedido</Button> : undefined}
    </Empty>
  ),
  Usage: () => (
    <Usage
      intro={<>Aviso amigável de que <b>não há dados</b>, e o caminho para criar o primeiro.</>}
      sections={[
        {
          title: 'Próximo passo',
          good: {
            caption: 'Diz o que falta e oferece a ação.',
            node: (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Você ainda não tem projetos">
                <Button size="small" type="primary">Criar projeto</Button>
              </Empty>
            ),
          },
          bad: { caption: '"Sem dados" deixa a pessoa sem saber o que fazer.', node: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Sem dados" /> },
        },
      ]}
      tips={['Se o vazio vem de um filtro, diga isso e ofereça limpá-lo.', 'ConfigProvider renderEmpty troca o vazio de todos os componentes.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.action ? ['Button', 'Empty'] : ['Empty'],
      body: jsx(
        'Empty',
        [
          v.image === 'simple' && { key: 'image', text: 'image={Empty.PRESENTED_IMAGE_SIMPLE}' },
          v.noText ? { key: 'noText', text: 'description={false}' } : str('description', v.description, ''),
        ],
        v.action ? lines(['<Button type="primary">Registrar pedido</Button>', 'action']) : undefined,
      ),
    }),
  props: propTable<EmptyProps>()([
    { name: 'image', type: 'ReactNode | string', default: 'PRESENTED_IMAGE_DEFAULT', description: 'Ilustração ou endereço de imagem.' },
    { name: 'description', type: 'ReactNode', default: '—', description: 'Texto; false esconde.' },
    { name: 'children', type: 'ReactNode', default: '—', description: 'Ações abaixo.' },
  ]),
}

export default doc
