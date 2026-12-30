import {
  AddIcon,
  BrowseIcon,
  CheckCircleFilledIcon,
  CheckCircleIcon,
  DeleteIcon,
  DownloadIcon,
  HeartFilledIcon,
  HeartIcon,
  HomeIcon,
  LoadingIcon,
  SearchIcon,
  SettingIcon,
  UserIcon,
  type IconProps,
} from 'tdesign-icons-react'
import { jsx, line, num, propTable, raw, str } from '../../code'
import { bool, choice, range, select } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'

const set = {
  SearchIcon,
  AddIcon,
  DeleteIcon,
  DownloadIcon,
  HomeIcon,
  UserIcon,
  SettingIcon,
  BrowseIcon,
  HeartIcon,
  HeartFilledIcon,
  CheckCircleIcon,
  CheckCircleFilledIcon,
  LoadingIcon,
}

const colors = {
  inherit: undefined,
  brand: 'var(--td-brand-color)',
  success: 'var(--td-success-color)',
  error: 'var(--td-error-color)',
  secondary: 'var(--td-text-color-secondary)',
}

const doc: ComponentDoc = {
  controls: [
    select('name', 'Ícone', 'SearchIcon', Object.keys(set), { prop: false }),
    range('size', 'Tamanho (px)', 32, [12, 64, 2]),
    choice('color', 'Cor', 'inherit', [['inherit', 'Do texto'], ['brand', 'Marca'], ['success', 'Sucesso'], ['error', 'Erro'], ['secondary', 'Apoio']], { prop: 'style' }),
    range('strokeWidth', 'Traço', 2, [0.5, 3, 0.5], { hint: 'O desenho base usa 2.' }),
    bool('fill', 'Segunda cor no preenchimento', false, { prop: 'fillColor' }),
  ],
  Preview: ({ values: v }) => {
    const Icon = set[v.name as keyof typeof set]
    return (
      <Icon
        size={`${v.size}px`}
        style={{ color: colors[v.color as keyof typeof colors] }}
        strokeWidth={Number(v.strokeWidth)}
        fillColor={v.fill ? 'var(--td-brand-color-light-hover)' : undefined}
        aria-hidden
      />
    )
  },
  Usage: () => (
    <Usage
      intro={
        <>
          Ícones <b>reforçam</b> um texto ou abreviam uma ação conhecida. Importe cada um pelo nome: assim só o que é usado
          entra no pacote final.
        </>
      }
      sections={[
        {
          title: 'Nome acessível',
          good: { caption: 'O botão diz em texto o que o desenho quer dizer.', node: <span className="row"><DeleteIcon size="20px" aria-hidden /> Excluir</span> },
          bad: { caption: 'Sozinho e sem rótulo, o desenho vira adivinhação.', node: <span className="row"><SettingIcon size="20px" aria-hidden /><BrowseIcon size="20px" aria-hidden /><SearchIcon size="20px" aria-hidden /></span> },
        },
      ]}
      tips={[
        'O componente genérico Icon, que recebe o nome em texto, baixa o desenho de um servidor da Tencent: prefira os ícones importados.',
        'O pacote traz logotipos de empresas (logo-*). Eles são marcas registradas e ficaram fora desta vitrine.',
      ]}
    />
  ),
  code: (v) => [
    line(`import { ${v.name} } from 'tdesign-icons-react'`, 'name'),
    line(''),
    line('export function Example() {'),
    line('  return ('),
    ...jsx(String(v.name), [
      str('size', `${v.size}px`),
      raw('color', v.color !== 'inherit', `style={{ color: '${colors[v.color as keyof typeof colors]}' }}`),
      num('strokeWidth', v.strokeWidth, 2),
      raw('fill', v.fill, "fillColor=\"var(--td-brand-color-light-hover)\""),
    ]).map((l) => ({ ...l, text: `    ${l.text}` })),
    line('  )'),
    line('}'),
  ],
  props: propTable<IconProps>()([
    { name: 'size', type: "'small' | 'medium' | 'large' | string", default: '1em', description: 'Tamanho; as três palavras valem 14, 16 e 18px.' },
    { name: 'style', type: 'CSSProperties', default: '—', description: 'A cor segue color (currentColor).' },
    { name: 'strokeWidth', type: 'number', default: '2', description: 'Espessura do traço.' },
    { name: 'strokeColor', type: 'string | string[]', default: '—', description: 'Cor do traço; um par pinta as duas camadas.' },
    { name: 'fillColor', type: 'string | string[]', default: '—', description: 'Cor das áreas preenchíveis.' },
    { name: 'className', type: 'string', default: '—', description: 'Classe extra.' },
    { name: 'onClick', type: '(e) => void', default: '—', description: 'Como num SVG comum.' },
  ]),
}

export default doc
