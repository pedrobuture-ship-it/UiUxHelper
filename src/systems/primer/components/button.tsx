import { Button, type ButtonProps } from '@primer/react'
import { DownloadIcon, PlusIcon, TriangleDownIcon } from '@primer/octicons-react'
import { flag, jsx, propTable, str, text } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example, icons } from '../kit'

const visuals = { none: undefined, plus: PlusIcon, download: DownloadIcon }
const iconNames: Record<string, string> = { plus: 'PlusIcon', download: 'DownloadIcon' }
const variants = {
  default: 'A ação comum. Pode haver várias.',
  primary: 'A ação principal da área, uma só.',
  invisible: 'Ações discretas, como numa barra.',
  danger: 'Apaga ou não tem volta.',
  link: 'Parece link, mas é uma ação.',
}

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Variante', 'default', variants),
    txt('label', 'Texto', 'Novo repositório', { prop: 'children' }),
    choice('size', 'Tamanho', 'medium', [['small', 'P'], ['medium', 'M'], ['large', 'G']]),
    choice('leadingVisual', 'Ícone antes', 'none', [['none', 'Nenhum'], ['plus', 'Mais'], ['download', 'Baixar']]),
    bool('count', 'Contador', false, { hint: 'Mostra um número depois do texto.' }),
    bool('trailingAction', 'Seta de menu'),
    bool('loading', 'Carregando'),
    bool('inactive', 'Inativo', false, { hint: 'Parece desativado, mas recebe foco e clique, para explicar o motivo.' }),
    bool('disabled', 'Desativado'),
    bool('block', 'Largura total'),
  ],
  Preview: ({ values }) => (
    <div style={{ display: 'flex', justifyContent: 'center', width: values.block ? 280 : undefined }}>
      <Button
        variant={values.variant as ButtonProps['variant']}
        size={values.size as ButtonProps['size']}
        leadingVisual={visuals[values.leadingVisual as keyof typeof visuals]}
        count={values.count ? 12 : undefined}
        trailingAction={values.trailingAction ? TriangleDownIcon : undefined}
        loading={values.loading as boolean}
        inactive={values.inactive as boolean}
        disabled={values.disabled as boolean}
        block={values.block as boolean}
      >
        {String(values.label)}
      </Button>
    </div>
  ),
  Sample: ({ option }) => <Button variant={option as ButtonProps['variant']}>Salvar</Button>,
  Usage: () => (
    <Usage
      intro="Botão é para agir: salvar, criar, apagar. Para ir a outra página, use Link ou LinkButton."
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'Um primary por área, o resto default.', node: <div className="row"><Button>Cancelar</Button><Button variant="primary">Salvar</Button></div> },
          bad: { caption: 'Dois primary disputam atenção.', node: <div className="row"><Button variant="primary">Cancelar</Button><Button variant="primary">Salvar</Button></div> },
        },
        {
          title: 'Texto',
          good: { caption: 'Verbo e objeto.', node: <Button variant="danger">Excluir repositório</Button> },
          bad: { caption: '"OK" não diz o que acontece.', node: <Button variant="danger">OK</Button> },
        },
      ]}
      tips={['Comece o texto com um verbo, em caixa de frase e sem ponto.', 'Prefira inactive com explicação a um disabled sem motivo aparente.']}
    />
  ),
  code: (v) => {
    const icon = iconNames[String(v.leadingVisual)]
    return example({
      imports: ['Button'],
      extraImports: [icons('leadingVisual', icon, icon), icons('trailingAction', v.trailingAction, 'TriangleDownIcon')],
      body: jsx(
        'Button',
        [str('variant', v.variant, 'default'), str('size', v.size, 'medium'), !!icon && { key: 'leadingVisual', text: `leadingVisual={${icon}}` }, !!v.count && { key: 'count', text: 'count={12}' }, !!v.trailingAction && { key: 'trailingAction', text: 'trailingAction={TriangleDownIcon}' }, flag('loading', v.loading), flag('inactive', v.inactive), flag('disabled', v.disabled), flag('block', v.block)],
        [text('label', v.label)],
      ),
    })
  },
  props: propTable<ButtonProps>()([
    { name: 'variant', type: "'default' | 'primary' | 'invisible' | 'danger' | 'link'", default: "'default'", description: 'Ênfase.' },
    { name: 'size', type: "'small' | 'medium' | 'large'", default: "'medium'", description: 'Altura.' },
    { name: 'leadingVisual', type: 'ícone', default: '—', description: 'Antes do texto.' },
    { name: 'trailingVisual', type: 'ícone', default: '—', description: 'Depois do texto.' },
    { name: 'trailingAction', type: 'ícone', default: '—', description: 'Indica que abre algo.' },
    { name: 'count', type: 'number | string', default: '—', description: 'Contador.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Mostra o spinner e anuncia a espera.' },
    { name: 'inactive', type: 'boolean', default: 'false', description: 'Indisponível, mas clicável.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Desativa.' },
    { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa a largura.' },
  ]),
}
export default doc
