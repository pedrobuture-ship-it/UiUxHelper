import { iconStyle } from '@react-spectrum/s2/style' with { type: 'macro' }
import Add from '@react-spectrum/s2/icons/Add'
import Edit from '@react-spectrum/s2/icons/Edit'
import Delete from '@react-spectrum/s2/icons/Delete'
import Search from '@react-spectrum/s2/icons/Search'
import Settings from '@react-spectrum/s2/icons/Settings'
import Bell from '@react-spectrum/s2/icons/Bell'
import Home from '@react-spectrum/s2/icons/Home'
import User from '@react-spectrum/s2/icons/User'
import UserGroup from '@react-spectrum/s2/icons/UserGroup'
import Folder from '@react-spectrum/s2/icons/Folder'
import File from '@react-spectrum/s2/icons/File'
import Calendar from '@react-spectrum/s2/icons/Calendar'
import Star from '@react-spectrum/s2/icons/Star'
import Heart from '@react-spectrum/s2/icons/Heart'
import Download from '@react-spectrum/s2/icons/Download'
import Upload from '@react-spectrum/s2/icons/Upload'
import Share from '@react-spectrum/s2/icons/Share'
import Copy from '@react-spectrum/s2/icons/Copy'
import Filter from '@react-spectrum/s2/icons/Filter'
import More from '@react-spectrum/s2/icons/More'
import Lock from '@react-spectrum/s2/icons/Lock'
import InfoCircle from '@react-spectrum/s2/icons/InfoCircle'
import AlertTriangle from '@react-spectrum/s2/icons/AlertTriangle'
import CheckmarkCircle from '@react-spectrum/s2/icons/CheckmarkCircle'
import Close from '@react-spectrum/s2/icons/Close'
import HelpCircle from '@react-spectrum/s2/icons/HelpCircle'
import Email from '@react-spectrum/s2/icons/Email'
import Print from '@react-spectrum/s2/icons/Print'
import Refresh from '@react-spectrum/s2/icons/Refresh'
import Visibility from '@react-spectrum/s2/icons/Visibility'
import { jsx, line, propTable, str } from '../../code'
import { choice, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const list = { Add, Edit, Delete, Search, Settings, Bell, Home, User, UserGroup, Folder, File, Calendar, Star, Heart, Download, Upload, Share, Copy, Filter, More, Lock, InfoCircle, AlertTriangle, CheckmarkCircle, Close, HelpCircle, Email, Print, Refresh, Visibility }

// O macro iconStyle() é resolvido na compilação: cada combinação precisa estar escrita.
const styles = {
  neutral: { XS: iconStyle({ size: 'XS', color: 'neutral' }), S: iconStyle({ size: 'S', color: 'neutral' }), M: iconStyle({ size: 'M', color: 'neutral' }), L: iconStyle({ size: 'L', color: 'neutral' }), XL: iconStyle({ size: 'XL', color: 'neutral' }) },
  accent: { XS: iconStyle({ size: 'XS', color: 'accent' }), S: iconStyle({ size: 'S', color: 'accent' }), M: iconStyle({ size: 'M', color: 'accent' }), L: iconStyle({ size: 'L', color: 'accent' }), XL: iconStyle({ size: 'XL', color: 'accent' }) },
  informative: { XS: iconStyle({ size: 'XS', color: 'informative' }), S: iconStyle({ size: 'S', color: 'informative' }), M: iconStyle({ size: 'M', color: 'informative' }), L: iconStyle({ size: 'L', color: 'informative' }), XL: iconStyle({ size: 'XL', color: 'informative' }) },
  positive: { XS: iconStyle({ size: 'XS', color: 'positive' }), S: iconStyle({ size: 'S', color: 'positive' }), M: iconStyle({ size: 'M', color: 'positive' }), L: iconStyle({ size: 'L', color: 'positive' }), XL: iconStyle({ size: 'XL', color: 'positive' }) },
  notice: { XS: iconStyle({ size: 'XS', color: 'notice' }), S: iconStyle({ size: 'S', color: 'notice' }), M: iconStyle({ size: 'M', color: 'notice' }), L: iconStyle({ size: 'L', color: 'notice' }), XL: iconStyle({ size: 'XL', color: 'notice' }) },
  negative: { XS: iconStyle({ size: 'XS', color: 'negative' }), S: iconStyle({ size: 'S', color: 'negative' }), M: iconStyle({ size: 'M', color: 'negative' }), L: iconStyle({ size: 'L', color: 'negative' }), XL: iconStyle({ size: 'XL', color: 'negative' }) },
}

type Name = keyof typeof list

const doc: ComponentDoc = {
  controls: [
    variant('name', 'Ícone', 'Edit', Object.fromEntries(Object.keys(list).map((n) => [n, ''])), { prop: 'import' }),
    choice('size', 'Tamanho', 'XL', [['XS', 'PP'], ['S', 'P'], ['M', 'M'], ['L', 'G'], ['XL', 'GG']], { prop: 'styles' }),
    choice('color', 'Cor', 'neutral', [['neutral', 'Neutra'], ['accent', 'Destaque'], ['informative', 'Informação'], ['positive', 'Positiva'], ['notice', 'Atenção'], ['negative', 'Negativa']], { prop: 'styles' }),
    choice('label', 'Nome acessível', '', [['', 'Enfeite', 'Acompanha um texto: fica escondido de leitores.'], ['sim', 'Com nome', 'Sozinho: precisa de aria-label.']], { prop: 'aria-label' }),
  ],
  Preview: ({ values }) => {
    const Icon = list[values.name as Name]
    return <Icon styles={styles[values.color as keyof typeof styles][values.size as 'M']} aria-label={values.label ? String(values.name) : undefined} />
  },
  Sample: ({ option }) => {
    const Icon = list[option as Name]
    return <Icon />
  },
  Usage: () => (
    <Usage
      intro={
        <>
          O pacote traz <b>centenas de ícones de fluxo de trabalho</b> em <code>@react-spectrum/s2/icons</code>, um arquivo por ícone. Aqui está uma amostra.
        </>
      }
      sections={[
        {
          title: 'Ícone e texto',
          good: { caption: 'Mesma cor do texto; o texto é o nome.', node: <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Email /> Enviar por e-mail</span> },
          bad: { caption: 'Cor de status só de enfeite confunde.', node: <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Email styles={styles.negative.M} /> Enviar por e-mail</span> },
        },
      ]}
      tips={['Ícone sozinho num botão pede aria-label e, de preferência, uma dica (Tooltip).', 'Use iconStyle() para tamanho e cor; não redimensione o SVG na mão.', 'Não misture estilos de ícone na mesma área.']}
    />
  ),
  code: (v) => {
    const name = String(v.name)
    return example({
      imports: [],
      extraImports: [`import ${name} from '@react-spectrum/s2/icons/${name}'`, "import { iconStyle } from '@react-spectrum/s2/style' with { type: 'macro' }"],
      body: jsx(name, [
        { key: v.color !== 'neutral' ? 'color' : 'size', text: `styles={iconStyle({ size: '${v.size}'${v.color === 'neutral' ? '' : `, color: '${v.color}'`} })}` },
        !!v.label && str('label', name, undefined, 'aria-label'),
      ]),
    })
  },
  props: propTable<React.ComponentProps<typeof Edit>>()([
    { name: 'styles', type: 'StyleString', default: '—', description: 'Gerado por iconStyle(): tamanho (XS a XL), cor e margens.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome para leitores de tela; sem ele o ícone é decorativo.' },
    { name: 'slot', type: 'string', default: '—', description: 'Posição dentro de um componente.' },
  ]),
}

export default doc
