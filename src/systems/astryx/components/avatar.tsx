import { Avatar, AvatarStatusDot, type AvatarProps } from '@astryxdesign/core/Avatar'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example } from '../kit'

const states = { success: 'Disponível', neutral: 'Ausente', error: 'Ocupado' } as const
type State = keyof typeof states

const doc: ComponentDoc = {
  controls: [
    txt('name', 'Nome', 'Ana Prado'),
    choice('size', 'Tamanho', 'lg', [['xsm', 'XP'], ['sm', 'P'], ['md', 'M'], ['lg', 'G'], ['xl', 'XG']]),
    choice('shape', 'Forma', 'circle', [['circle', 'Círculo'], ['rounded', 'Arredondado'], ['square', 'Quadrado']]),
    choice('state', 'Presença', '', [['', 'Nenhuma'], ['success', 'Disponível'], ['neutral', 'Ausente'], ['error', 'Ocupado']], { prop: 'status' }),
    bool('src', 'Com imagem'),
    bool('clickable', 'Clicável', false, { prop: 'onClick' }),
  ],
  Preview: ({ values }) => (
    <Avatar
      name={String(values.name)}
      size={values.size as AvatarProps['size']}
      shape={values.shape as AvatarProps['shape']}
      src={values.src ? picture('#7ab8ff', '#2f5d8c') : undefined}
      status={values.state ? <AvatarStatusDot variant={values.state as State} label={states[values.state as State]} /> : undefined}
      onClick={values.clickable ? () => {} : undefined}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Avatar identifica <b>uma pessoa ou equipe</b> por foto, iniciais ou um ícone padrão.</>}
      sections={[
        {
          title: 'Sempre com nome',
          good: { caption: 'Sem foto, aparecem as iniciais e o leitor de tela anuncia o nome.', node: <Avatar name="Bruno Lima" size="lg" /> },
          bad: { caption: 'Sem nome, sobra um desenho genérico que não identifica ninguém.', node: <Avatar size="lg" /> },
        },
      ]}
      tips={['Logotipos e produtos não são avatares: use imagem ou ícone.', 'A presença tem cor e forma diferentes, para não depender só da cor.']}
    />
  ),
  code: (v) =>
    example({
      imports: v.state ? ['Avatar', 'AvatarStatusDot'] : ['Avatar'],
      body: jsx('Avatar', [
        str('name', v.name),
        str('size', v.size, 'md'),
        str('shape', v.shape, 'circle'),
        flag('src', v.src, 'src="/fotos/ana.jpg"'),
        !!v.state && line(`status={<AvatarStatusDot variant="${v.state}" label="${states[v.state as State]}" />}`, 'state'),
        flag('clickable', v.clickable, 'onClick={() => {}}'),
      ]),
    }),
  props: propTable<AvatarProps>()([
    { name: 'name', type: 'string', default: '—', description: 'Gera as iniciais e o texto alternativo.' },
    { name: 'src', type: 'string', default: '—', description: 'Endereço da imagem.' },
    { name: 'fallbackSrc', type: 'string', default: '—', description: 'Segunda imagem se a primeira falhar.' },
    { name: 'size', type: "'xsm' | 'sm' | 'md' | 'lg' | 'xl' | número", default: "'md'", description: 'De 20 a 180 px.' },
    { name: 'shape', type: "'circle' | 'rounded' | 'square'", default: "'circle'", description: 'Forma.' },
    { name: 'status', type: 'ReactNode', default: '—', description: 'Em geral AvatarStatusDot.' },
    { name: 'tooltip', type: 'string | boolean', default: 'true', description: 'Dica com o nome.' },
    { name: 'href', type: 'string', default: '—', description: 'Torna o avatar um link.' },
    { name: 'onClick', type: '(e) => void', default: '—', description: 'Torna o avatar um botão.' },
  ]),
}

export default doc
