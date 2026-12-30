import CloudUpload from '@react-spectrum/s2/illustrations/linear/CloudUpload'
import GCloudUpload from '@react-spectrum/s2/illustrations/gradient/generic1/CloudUpload'
import DropToUpload from '@react-spectrum/s2/illustrations/linear/DropToUpload'
import GDropToUpload from '@react-spectrum/s2/illustrations/gradient/generic1/DropToUpload'
import NoElements from '@react-spectrum/s2/illustrations/linear/NoElements'
import GNoElements from '@react-spectrum/s2/illustrations/gradient/generic1/NoElements'
import Search from '@react-spectrum/s2/illustrations/linear/Search'
import GSearch from '@react-spectrum/s2/illustrations/gradient/generic1/Search'
import Lightbulb from '@react-spectrum/s2/illustrations/linear/Lightbulb'
import GLightbulb from '@react-spectrum/s2/illustrations/gradient/generic1/Lightbulb'
import Rocket from '@react-spectrum/s2/illustrations/linear/Rocket'
import GRocket from '@react-spectrum/s2/illustrations/gradient/generic1/Rocket'
import Document from '@react-spectrum/s2/illustrations/linear/Document'
import GDocument from '@react-spectrum/s2/illustrations/gradient/generic1/Document'
import Server from '@react-spectrum/s2/illustrations/linear/Server'
import GServer from '@react-spectrum/s2/illustrations/gradient/generic1/Server'
import FolderOpen from '@react-spectrum/s2/illustrations/linear/FolderOpen'
import GFolderOpen from '@react-spectrum/s2/illustrations/gradient/generic1/FolderOpen'
import Image from '@react-spectrum/s2/illustrations/linear/Image'
import GImage from '@react-spectrum/s2/illustrations/gradient/generic1/Image'
import Calendar from '@react-spectrum/s2/illustrations/linear/Calendar'
import GCalendar from '@react-spectrum/s2/illustrations/gradient/generic1/Calendar'
import Camera from '@react-spectrum/s2/illustrations/linear/Camera'
import GCamera from '@react-spectrum/s2/illustrations/gradient/generic1/Camera'
import Bell from '@react-spectrum/s2/illustrations/linear/Bell'
import GBell from '@react-spectrum/s2/illustrations/gradient/generic1/Bell'
import Gift from '@react-spectrum/s2/illustrations/linear/Gift'
import GGift from '@react-spectrum/s2/illustrations/gradient/generic1/Gift'
import LockClose from '@react-spectrum/s2/illustrations/linear/LockClose'
import GLockClose from '@react-spectrum/s2/illustrations/gradient/generic1/LockClose'
import MailOpen from '@react-spectrum/s2/illustrations/linear/MailOpen'
import GMailOpen from '@react-spectrum/s2/illustrations/gradient/generic1/MailOpen'
import Paperairplane from '@react-spectrum/s2/illustrations/linear/Paperairplane'
import GPaperairplane from '@react-spectrum/s2/illustrations/gradient/generic1/Paperairplane'
import Star from '@react-spectrum/s2/illustrations/linear/Star'
import GStar from '@react-spectrum/s2/illustrations/gradient/generic1/Star'
import Trophy from '@react-spectrum/s2/illustrations/linear/Trophy'
import GTrophy from '@react-spectrum/s2/illustrations/gradient/generic1/Trophy'
import UserGroup from '@react-spectrum/s2/illustrations/linear/UserGroup'
import GUserGroup from '@react-spectrum/s2/illustrations/gradient/generic1/UserGroup'
import Heart from '@react-spectrum/s2/illustrations/linear/Heart'
import GHeart from '@react-spectrum/s2/illustrations/gradient/generic1/Heart'
import Flag from '@react-spectrum/s2/illustrations/linear/Flag'
import GFlag from '@react-spectrum/s2/illustrations/gradient/generic1/Flag'
import Globe from '@react-spectrum/s2/illustrations/linear/Globe'
import GGlobe from '@react-spectrum/s2/illustrations/gradient/generic1/Globe'
import Sparkles from '@react-spectrum/s2/illustrations/linear/Sparkles'
import GSparkles from '@react-spectrum/s2/illustrations/gradient/generic1/Sparkles'
import { Heading, IllustratedMessage } from '@react-spectrum/s2'
import { jsx, line, propTable, str } from '../../code'
import { choice, variant } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const linear = { CloudUpload, DropToUpload, NoElements, Search, Lightbulb, Rocket, Document, Server, FolderOpen, Image, Calendar, Camera, Bell, Gift, LockClose, MailOpen, Paperairplane, Star, Trophy, UserGroup, Heart, Flag, Globe, Sparkles }
const gradient = { CloudUpload: GCloudUpload, DropToUpload: GDropToUpload, NoElements: GNoElements, Search: GSearch, Lightbulb: GLightbulb, Rocket: GRocket, Document: GDocument, Server: GServer, FolderOpen: GFolderOpen, Image: GImage, Calendar: GCalendar, Camera: GCamera, Bell: GBell, Gift: GGift, LockClose: GLockClose, MailOpen: GMailOpen, Paperairplane: GPaperairplane, Star: GStar, Trophy: GTrophy, UserGroup: GUserGroup, Heart: GHeart, Flag: GFlag, Globe: GGlobe, Sparkles: GSparkles }

type Name = keyof typeof linear

const doc: ComponentDoc = {
  controls: [
    variant('name', 'Ilustração', 'Rocket', Object.fromEntries(Object.keys(linear).map((n) => [n, ''])), { prop: 'import' }),
    choice('kind', 'Estilo', 'linear', [['linear', 'Traço', 'O padrão; para erros e telas com várias.'], ['gradient', 'Degradê', 'Para momentos de destaque.']], { prop: 'import' }),
    choice('size', 'Tamanho', 'L', [['S', 'P'], ['M', 'M'], ['L', 'G']]),
  ],
  Preview: ({ values }) => {
    const Art = (values.kind === 'gradient' ? gradient : linear)[values.name as Name]
    return (
      <IllustratedMessage size={values.size as 'M'}>
        <Art />
        <Heading>{String(values.name)}</Heading>
      </IllustratedMessage>
    )
  },
  Sample: ({ option }) => {
    const Art = linear[option as Name]
    return <Art />
  },
  Usage: () => (
    <Usage
      intro={
        <>
          O pacote traz ilustrações em <b>traço</b> e em <b>degradê</b>, uma por arquivo. Dentro de um <b>IllustratedMessage</b>, o tamanho vem dele. Aqui está uma amostra.
        </>
      }
      sections={[
        {
          title: 'Atenção',
          good: { caption: 'Uma ilustração em degradê no momento principal.', node: <GRocket /> },
          bad: {
            caption: 'Várias em degradê disputam o olhar; use as de traço.',
            node: (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <GRocket />
                <GGift />
                <GTrophy />
              </div>
            ),
          },
        },
      ]}
      tips={['Não redimensione o desenho: use o size do IllustratedMessage.', 'Não desenhe ilustrações de traço próprias no mesmo estilo.', 'Elas acompanham o tema claro e escuro.']}
    />
  ),
  code: (v) => {
    const name = String(v.name)
    const path = v.kind === 'gradient' ? 'gradient/generic1' : 'linear'
    return example({
      imports: ['Heading', 'IllustratedMessage'],
      extraImports: [`import ${name} from '@react-spectrum/s2/illustrations/${path}/${name}'`],
      body: jsx('IllustratedMessage', [str('size', v.size, 'M')], [line(`<${name} />`, 'name'), line('<Heading>Título da tela</Heading>')]),
    })
  },
  props: propTable<React.ComponentProps<typeof Rocket>>()([
    { name: 'styles', type: 'StyleString', default: '—', description: 'Margens e posição.' },
    { name: 'aria-label', type: 'string', default: '—', description: 'Nome para leitores de tela.' },
  ]),
}

export default doc
