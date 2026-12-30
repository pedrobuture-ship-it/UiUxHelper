import { Link, type LinkProps } from '@astryxdesign/core/Link'
import { Text } from '@astryxdesign/core/Text'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { NoNavigation } from '../demo'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('children', 'Texto', 'Ver o guia de publicação'),
    choice('color', 'Cor', 'accent', [['accent', 'Destaque'], ['primary', 'Texto'], ['secondary', 'Apoio'], ['inherit', 'Herdada']]),
    choice('weight', 'Peso', 'normal', [['normal', 'Normal'], ['medium', 'Médio'], ['semibold', 'Semi'], ['bold', 'Negrito']]),
    bool('hasUnderline', 'Sempre sublinhado'),
    bool('isExternalLink', 'Abre em outra aba', false, { hint: 'Acrescenta o ícone e os atributos seguros.' }),
    bool('isStandalone', 'Fora de um parágrafo', true),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <NoNavigation>
      <Link
        href="https://exemplo.com.br/guia"
        color={values.color as LinkProps['color']}
        weight={values.weight as LinkProps['weight']}
        hasUnderline={values.hasUnderline as boolean}
        isExternalLink={values.isExternalLink as boolean}
        newTabLabel="(abre em nova aba)"
        isStandalone={values.isStandalone as boolean}
        isDisabled={values.isDisabled as boolean}
      >
        {String(values.children)}
      </Link>
    </NoNavigation>
  ),
  Usage: () => (
    <Usage
      intro={<>Link <b>leva</b> a outra página ou endereço. Se a pessoa vai salvar, excluir ou enviar, é um botão.</>}
      sections={[
        {
          title: 'Texto do link',
          good: { caption: 'O texto diz o destino.', node: <NoNavigation><Text>Leia as <Link href="#" hasUnderline>regras de reembolso</Link>.</Text></NoNavigation> },
          bad: { caption: '"Clique aqui" não diz nada a quem lista os links.', node: <NoNavigation><Text><Link href="#" hasUnderline>Clique aqui</Link> para saber mais.</Text></NoNavigation> },
        },
      ]}
      tips={['No meio de um texto, sublinhe: a cor sozinha não basta.', 'Use label apenas quando o conteúdo não é texto.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Link'],
      body: jsx(
        'Link',
        [line('href="https://exemplo.com.br/guia"'), str('color', v.color, 'accent'), str('weight', v.weight, 'normal'), flag('hasUnderline', v.hasUnderline), flag('isExternalLink', v.isExternalLink), !!v.isExternalLink && line('newTabLabel="(abre em nova aba)"', 'isExternalLink'), flag('isStandalone', v.isStandalone), flag('isDisabled', v.isDisabled)],
        [text('children', v.children)],
      ),
    }),
  props: propTable<LinkProps>()([
    { name: 'children', type: 'ReactNode', default: '—', description: 'Conteúdo do link.' },
    { name: 'href', type: 'string', default: '—', description: 'Destino.' },
    { name: 'color', type: "'primary' | 'secondary' | 'accent' | 'inherit' | …", default: "'accent'", description: 'Cor do texto.' },
    { name: 'weight', type: "'normal' | 'medium' | 'semibold' | 'bold'", default: '—', description: 'Peso.' },
    { name: 'hasUnderline', type: 'boolean', default: 'false', description: 'Sublinhado permanente.' },
    { name: 'isExternalLink', type: 'boolean', default: 'false', description: 'Nova aba, com ícone.' },
    { name: 'newTabLabel', type: 'string', default: "'(opens in new tab)'", description: 'Aviso para leitores de tela; traduza.' },
    { name: 'isStandalone', type: 'boolean', default: 'false', description: 'Aplica o tamanho de texto base.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Não navega.' },
    { name: 'label', type: 'string', default: '—', description: 'aria-label, para links sem texto.' },
    { name: 'as', type: 'Component', default: "'a'", description: 'Componente de link do roteador.' },
  ]),
}

export default doc
