import { Button } from '@astryxdesign/core/Button'
import { Heading } from '@astryxdesign/core/Heading'
import { Icon } from '@astryxdesign/core/Icon'
import { IconButton } from '@astryxdesign/core/IconButton'
import { Toolbar, type ToolbarProps } from '@astryxdesign/core/Toolbar'
import { Filter, RefreshCw } from 'lucide-react'
import { jsx, line, propTable, str } from '../../code'
import { bool, choice } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, lucide, sizes, type Size } from '../kit'

const doc: ComponentDoc = {
  controls: [
    sizes(),
    choice('variant', 'Fundo', 'transparent', [['transparent', 'Sem'], ['section', 'Seção'], ['muted', 'Suave']]),
    bool('dividers', 'Linha embaixo', true),
  ],
  Preview: ({ values }) => (
    <div className="ax-box">
      <Toolbar
        label="Ações da lista de pedidos"
        size={values.size as Size}
        variant={values.variant as ToolbarProps['variant']}
        dividers={values.dividers ? ['bottom'] : undefined}
        startContent={<Heading level={3}>Pedidos</Heading>}
        endContent={
          <>
            <IconButton label="Filtrar" tooltip="Filtrar" variant="ghost" icon={<Icon icon={Filter} />} />
            <IconButton label="Atualizar" tooltip="Atualizar" variant="ghost" icon={<Icon icon={RefreshCw} />} />
            <Button label="Novo pedido" variant="primary" />
          </>
        }
      />
      <div style={{ padding: 16 }}>Conteúdo abaixo da barra.</div>
    </div>
  ),
  Usage: () => (
    <Usage
      intro={<>Toolbar organiza <b>ações do conteúdo</b> em começo, meio e fim, com o tamanho definido uma vez só.</>}
      sections={[
        {
          title: 'Quantidade',
          good: { caption: 'Poucas ações; o resto vai para um menu.', node: <Toolbar label="Ações" size="sm" endContent={<><Button label="Exportar" /><Button label="Novo" variant="primary" /></>} /> },
          bad: { caption: 'Barra lotada: nada se destaca.', node: <Toolbar label="Ações" size="sm" endContent={<>{['Novo', 'Abrir', 'Salvar', 'Imprimir', 'Exportar'].map((a) => <Button key={a} label={a} />)}</>} /> },
        },
      ]}
      tips={['Não é a navegação do aplicativo: para isso há TopNav e SideNav.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', 'Heading', 'Icon', 'IconButton', 'Toolbar'],
      extraImports: [lucide('Filter', 'RefreshCw')],
      body: jsx('Toolbar', [
        line('label="Ações da lista de pedidos"'),
        str('size', v.size, 'md'),
        str('variant', v.variant, 'transparent'),
        !!v.dividers && line("dividers={['bottom']}", 'dividers'),
        line('startContent={<Heading level={3}>Pedidos</Heading>}'),
        line('endContent={'),
        line('  <>'),
        line('    <IconButton label="Filtrar" tooltip="Filtrar" variant="ghost" icon={<Icon icon={Filter} />} />'),
        line('    <IconButton label="Atualizar" tooltip="Atualizar" variant="ghost" icon={<Icon icon={RefreshCw} />} />'),
        line('    <Button label="Novo pedido" variant="primary" />'),
        line('  </>'),
        line('}'),
      ]),
    }),
  props: propTable<ToolbarProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome da barra.' },
    { name: 'startContent', type: 'ReactNode', default: '—', description: 'Começo.' },
    { name: 'centerContent', type: 'ReactNode', default: '—', description: 'Meio.' },
    { name: 'endContent', type: 'ReactNode', default: '—', description: 'Fim.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamanho dos controles internos.' },
    { name: 'variant', type: 'SectionVariant', default: "'transparent'", description: 'Fundo.' },
    { name: 'dividers', type: "('top' | 'bottom' | 'start' | 'end')[]", default: '—', description: 'Linhas de separação.' },
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção e setas do teclado.' },
    { name: 'gap', type: '0 … 10', default: '1', description: 'Espaço entre itens.' },
  ]),
}

export default doc
