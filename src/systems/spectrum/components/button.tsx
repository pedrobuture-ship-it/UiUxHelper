import { Button, type ButtonProps, Text } from '@react-spectrum/s2'
import Add from '@react-spectrum/s2/icons/Add'
import { flag, jsx, line, propTable, str, text } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { element, example, sizes, type Size } from '../kit'

const variants = {
  accent: 'A ação essencial da tela, com o azul de destaque. No máximo três por tela.',
  primary: 'O padrão: ênfase média.',
  secondary: 'Ênfase baixa. Acompanha outro botão; não fica sozinho num grupo.',
  negative: 'Ação destrutiva ou com consequência ruim. Use pouco.',
  premium: 'Chamada para um recurso pago, em degradê.',
  genai: 'Ação de IA generativa, em degradê.',
}

const toProps = (v: Values): Omit<ButtonProps, 'children'> => ({
  variant: v.variant as ButtonProps['variant'],
  fillStyle: v.fillStyle as ButtonProps['fillStyle'],
  size: v.size as Size,
  staticColor: (v.staticColor || undefined) as ButtonProps['staticColor'],
  isPending: v.isPending as boolean,
  isDisabled: v.isDisabled as boolean,
})

const pair = (first: [string, ButtonProps['variant']], second: [string, ButtonProps['variant']]) => (
  <div className="row">
    <Button variant={second[1]} fillStyle={second[1] === 'secondary' ? 'outline' : 'fill'}>{second[0]}</Button>
    <Button variant={first[1]}>{first[0]}</Button>
  </div>
)

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Variante', 'accent', variants),
    txt('label', 'Texto', 'Salvar alterações', { prop: 'children' }),
    choice('fillStyle', 'Preenchimento', 'fill', [
      ['fill', 'Cheio'],
      ['outline', 'Contorno', 'Sem fundo. Para ações secundárias.'],
    ]),
    sizes('M é o mais usado; os outros criam hierarquia.'),
    choice('staticColor', 'Cor fixa', '', [
      ['', 'Do tema'],
      ['white', 'Branca', 'Sobre fundo ou imagem escura, nos dois temas.'],
      ['black', 'Preta', 'Sobre fundo ou imagem clara, nos dois temas.'],
    ]),
    bool('icon', 'Ícone', false, { hint: 'Vai com o texto dentro de <Text>.' }),
    bool('isPending', 'Em andamento', false, { hint: 'O indicador só aparece depois de 1 segundo.' }),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <div className="sp-demo" style={{ background: values.staticColor === 'white' ? '#1d3f8f' : values.staticColor === 'black' ? '#f5d9a8' : 'transparent' }}>
      <Button {...toProps(values)}>
      {/* O texto solto precisa ser o único filho para o botão o embrulhar em <Text>. */}
      {values.icon ? (
        <>
          <Add />
          <Text>{String(values.label)}</Text>
        </>
      ) : (
        String(values.label)
      )}
      </Button>
    </div>
  ),
  Sample: ({ option }) => (
    <Button size="S" variant={option as ButtonProps['variant']}>
      Botão
    </Button>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Botão é para <b>agir</b>: salvar, enviar, excluir. Para só levar a outra página, use <b>Link</b> ou <b>LinkButton</b>.
        </>
      }
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'Um destaque e o apoio em secundário com contorno.', node: pair(['Publicar', 'accent'], ['Cancelar', 'secondary']) },
          bad: { caption: 'Dois destaques disputam a atenção.', node: pair(['Publicar', 'accent'], ['Cancelar', 'accent']) },
        },
        {
          title: 'Texto',
          good: { caption: 'Um verbo que diz o resultado.', node: pair(['Criar conta', 'accent'], ['Voltar', 'secondary']) },
          bad: { caption: '"Enviar" fala do formulário, não do que a pessoa faz.', node: pair(['Enviar', 'accent'], ['Clique aqui!', 'secondary']) },
        },
      ]}
      tips={[
        'Texto curto: de uma a duas palavras, sem ponto nem exclamação, só com a primeira letra maiúscula.',
        'Ícone só quando ajuda a entender a ação, nunca de enfeite.',
        'isPending é para esperas curtas, de até 5 segundos. Para mais que isso, use uma barra ou um círculo de progresso fora do botão.',
        'Não troque as cores das variantes: elas já têm o contraste conferido.',
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button', ...(v.icon ? ['Text'] : [])],
      icons: [!!v.icon && 'Add'],
      body: jsx(
        'Button',
        [str('variant', v.variant, 'primary'), str('fillStyle', v.fillStyle, 'fill'), str('size', v.size, 'M'), str('staticColor', v.staticColor, ''), flag('isPending', v.isPending), flag('isDisabled', v.isDisabled)],
        v.icon ? [line('<Add />', 'icon'), element('Text', 'label', v.label)] : [text('label', v.label)],
      ),
    }),
  props: propTable<ButtonProps>()([
    { name: 'variant', type: "'primary' | 'secondary' | 'accent' | 'negative' | 'premium' | 'genai'", default: "'primary'", description: 'Nível de ênfase.' },
    { name: 'fillStyle', type: "'fill' | 'outline'", default: "'fill'", description: 'Fundo cheio ou só contorno.' },
    { name: 'size', type: "'S' | 'M' | 'L' | 'XL'", default: "'M'", description: 'Tamanho.' },
    { name: 'staticColor', type: "'white' | 'black' | 'auto'", default: '—', description: 'Cor que não muda com o tema, para fundos coloridos.' },
    { name: 'isPending', type: 'boolean', default: 'false', description: 'Mostra o andamento e ignora novos cliques, sem perder o foco.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa o botão.' },
    { name: 'onPress', type: '(e: PressEvent) => void', default: '—', description: 'Ação, por mouse, toque ou teclado.' },
    { name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", description: 'Papel dentro de um formulário.' },
    { name: 'styles', type: 'StylesProp', default: '—', description: 'Estilos de leiaute gerados pela macro style().' },
  ]),
}

export default doc
