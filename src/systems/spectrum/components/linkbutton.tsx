import { LinkButton, type LinkButtonProps, Text } from '@react-spectrum/s2'
import OpenIn from '@react-spectrum/s2/icons/OpenIn'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, select, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { element, example, sizes, type Size } from '../kit'

const href = 'https://react-spectrum.adobe.com/LinkButton'

const toProps = (v: Values): Omit<LinkButtonProps, 'children'> => ({
  variant: v.variant as LinkButtonProps['variant'],
  fillStyle: v.fillStyle as LinkButtonProps['fillStyle'],
  size: v.size as Size,
  isDisabled: v.isDisabled as boolean,
})

const doc: ComponentDoc = {
  controls: [
    select('variant', 'Variante', 'primary', ['primary', 'secondary', 'accent', 'negative', 'premium', 'genai']),
    choice('fillStyle', 'Preenchimento', 'fill', [['fill', 'Cheio'], ['outline', 'Contorno']]),
    txt('label', 'Texto', 'Ver documentação', { prop: 'children' }),
    sizes(),
    bool('newTab', 'Abrir em outra aba', true, { prop: 'target', hint: 'Avise no texto ou com um ícone quando o link sai da tela.' }),
    bool('icon', 'Ícone', false),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <LinkButton {...toProps(values)} href={href} target={values.newTab ? '_blank' : undefined}>
      {/* O texto solto precisa ser o único filho para o botão o embrulhar em <Text>. */}
      {values.icon ? (
        <>
          <OpenIn />
          <Text>{String(values.label)}</Text>
        </>
      ) : (
        String(values.label)
      )}
    </LinkButton>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          LinkButton <b>navega</b> com a aparência de botão. Por baixo é um link: abre em outra aba, copia o endereço e é anunciado como link.
        </>
      }
      sections={[
        {
          title: 'Link ou botão',
          good: {
            caption: 'Vai para outra página: é um LinkButton.',
            node: (
              <LinkButton href={href} target="_blank" variant="accent">
                Ver planos
              </LinkButton>
            ),
          },
          bad: {
            caption: 'Apagar é uma ação: link não serve.',
            node: (
              <LinkButton href={href} target="_blank" variant="negative">
                Excluir arquivo
              </LinkButton>
            ),
          },
        },
      ]}
      tips={['Sem destino, use Button.', 'Com um roteador, passe router ao Provider para a navegação não recarregar a página.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['LinkButton', ...(v.icon ? ['Text'] : [])],
      icons: [!!v.icon && 'OpenIn'],
      body: jsx(
        'LinkButton',
        [
          line(`href="${href}"`),
          !!v.newTab && { key: 'newTab', text: 'target="_blank"' },
          str('variant', v.variant, 'primary'),
          str('fillStyle', v.fillStyle, 'fill'),
          str('size', v.size, 'M'),
          flag('isDisabled', v.isDisabled),
        ],
        v.icon ? [line('<OpenIn />', 'icon'), element('Text', 'label', v.label)] : [text('label', v.label)],
      ),
    }),
  props: propTable<LinkButtonProps>()([
    { name: 'href', type: 'string', default: '—', description: 'Destino do link.' },
    { name: 'target', type: 'string', default: '—', description: '"_blank" abre em outra aba.' },
    { name: 'variant', type: "'primary' | 'secondary' | 'accent' | 'negative' | 'premium' | 'genai'", default: "'primary'", description: 'Nível de ênfase.' },
    { name: 'fillStyle', type: "'fill' | 'outline'", default: "'fill'", description: 'Fundo cheio ou só contorno.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'staticColor', type: "'white' | 'black' | 'auto'", default: '—', description: 'Cor fixa para fundos coloridos.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o link.' },
  ]),
}

export default doc
