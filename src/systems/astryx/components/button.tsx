import { Button, type ButtonProps } from '@astryxdesign/core/Button'
import { Plus } from 'lucide-react'
import { flag, jsx, propTable, raw, str } from '../../code'
import { bool, choice, txt, variant } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { example, lucide, sizes, type Size } from '../kit'

const emphasis = {
  primary: 'A ação principal da tela. Uma só.',
  secondary: 'O padrão, para as demais ações.',
  ghost: 'Sem fundo, para barras e lugares apertados.',
  destructive: 'Apaga ou desfaz algo; peça confirmação.',
}

const toProps = (v: Values): ButtonProps => ({
  label: String(v.label),
  variant: v.variant as ButtonProps['variant'],
  size: v.size as Size,
  elevation: v.elevation as ButtonProps['elevation'],
  icon: v.icon || v.isIconOnly ? <Plus size="1em" /> : undefined,
  isIconOnly: v.isIconOnly as boolean,
  isLoading: v.isLoading as boolean,
  isDisabled: v.isDisabled as boolean,
})

const pair = (first: ButtonProps, second: ButtonProps) => (
  <div className="row">
    <Button {...second} />
    <Button {...first} />
  </div>
)

const doc: ComponentDoc = {
  controls: [
    variant('variant', 'Variante', 'primary', emphasis),
    txt('label', 'Texto', 'Salvar alterações', { prop: 'label', hint: 'Também é o nome lido pelo leitor de tela.' }),
    sizes(),
    choice('elevation', 'Sombra', 'none', [['none', 'Nenhuma'], ['low', 'Baixa'], ['med', 'Média'], ['high', 'Alta']]),
    bool('icon', 'Ícone', false),
    bool('isIconOnly', 'Só o ícone', false, { hint: 'O texto vira o nome acessível.' }),
    bool('isLoading', 'Carregando'),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => <Button {...toProps(values)} />,
  Sample: ({ option }) => <Button label="Botão" size="sm" variant={option as ButtonProps['variant']} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Botão é para <b>agir</b>: salvar, enviar, excluir. Para só ir a outra página, use um <b>Link</b>.
        </>
      }
      sections={[
        {
          title: 'Hierarquia',
          good: { caption: 'Um primário e o de apoio sem peso.', node: pair({ label: 'Publicar', variant: 'primary' }, { label: 'Cancelar', variant: 'ghost' }) },
          bad: { caption: 'Dois primários disputam a atenção.', node: pair({ label: 'Publicar', variant: 'primary' }, { label: 'Cancelar', variant: 'primary' }) },
        },
        {
          title: 'Texto',
          good: { caption: 'Diz o que acontece.', node: pair({ label: 'Enviar convite', variant: 'primary' }, { label: 'Voltar' }) },
          bad: { caption: '"OK" não diz nada fora de contexto.', node: pair({ label: 'OK', variant: 'primary' }, { label: 'Clique aqui' }) },
        },
      ]}
      tips={['Mostre isLoading em ações demoradas; o botão continua focável e avisa que está ocupado.', 'Só com ícone, prefira o IconButton e dê uma dica (tooltip).']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Button'],
      extraImports: [(!!v.icon || !!v.isIconOnly) && lucide('Plus')],
      body: jsx('Button', [
        str('label', v.label),
        str('variant', v.variant, 'secondary'),
        str('size', v.size, 'md'),
        str('elevation', v.elevation, 'none'),
        raw(v.isIconOnly ? 'isIconOnly' : 'icon', v.icon || v.isIconOnly, 'icon={<Plus size="1em" />}'),
        flag('isIconOnly', v.isIconOnly),
        flag('isLoading', v.isLoading),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<ButtonProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome do botão: texto visível ou, só com ícone, o aria-label.' },
    { name: 'variant', type: "'primary' | 'secondary' | 'ghost' | 'destructive'", default: "'secondary'", description: 'Estilo visual.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Altura; herda do contêiner quando há um.' },
    { name: 'elevation', type: "'none' | 'low' | 'med' | 'high'", default: "'none'", description: 'Sombra em repouso, para botões flutuantes.' },
    { name: 'icon', type: 'ReactNode', default: '—', description: 'Ícone antes do texto.' },
    { name: 'isIconOnly', type: 'boolean', default: 'false', description: 'Botão quadrado só com o ícone.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Mostra o indicador e impede novo clique.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Desativa, mantendo o foco por teclado.' },
    { name: 'endContent', type: 'ReactNode', default: '—', description: 'Conteúdo depois do texto, como um Badge.' },
    { name: 'tooltip', type: 'string', default: '—', description: 'Dica ao passar o mouse.' },
    { name: 'href', type: 'string', default: '—', description: 'Renderiza como link.' },
    { name: 'clickAction', type: '(e) => void | Promise<void>', default: '—', description: 'Ação assíncrona: o botão carrega até a promessa terminar.' },
  ]),
}

export default doc
