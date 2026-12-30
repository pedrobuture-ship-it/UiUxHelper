import { Divider, type DividerProps } from '@astryxdesign/core/Divider'
import { jsx, line, propTable, str } from '../../code'
import { choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    choice('orientation', 'Direção', 'horizontal', [['horizontal', 'Horizontal'], ['vertical', 'Vertical']]),
    choice('variant', 'Força', 'subtle', [['subtle', 'Suave'], ['strong', 'Forte']]),
    txt('label', 'Rótulo', 'ou'),
  ],
  Preview: ({ values }) => {
    const vertical = values.orientation === 'vertical'
    return (
      <div className="ax-narrow" style={{ display: 'flex', flexDirection: vertical ? 'row' : 'column', gap: 12, height: vertical ? 80 : undefined, justifyContent: 'center', alignItems: vertical ? 'stretch' : undefined }}>
        <span>Entrar com e-mail</span>
        <Divider orientation={values.orientation as DividerProps['orientation']} variant={values.variant as DividerProps['variant']} label={String(values.label) || undefined} />
        <span>Criar conta</span>
      </div>
    )
  },
  Usage: () => (
    <Usage
      intro={<>Divider é a <b>linha que separa grupos</b> de conteúdo.</>}
      sections={[
        {
          title: 'Espaço primeiro',
          good: { caption: 'Uma linha onde o assunto muda.', node: <div><div>Dados</div><Divider /><div>Pagamento</div></div> },
          bad: { caption: 'Linha entre cada frase vira grade.', node: <div><div>Nome</div><Divider /><div>Apelido</div><Divider /><div>Cidade</div><Divider /><div>País</div></div> },
        },
      ]}
    />
  ),
  code: (v) =>
    example({
      imports: ['Divider'],
      body: jsx('Divider', [str('orientation', v.orientation, 'horizontal'), str('variant', v.variant, 'subtle'), str('label', v.label, '')]),
    }).map((l) => (l.text.trim() === '<Divider />' ? line(l.text) : l)),
  props: propTable<DividerProps>()([
    { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Direção.' },
    { name: 'variant', type: "'subtle' | 'strong'", default: "'subtle'", description: 'Peso da linha.' },
    { name: 'label', type: 'ReactNode', default: '—', description: 'Texto no meio.' },
    { name: 'isFullBleed', type: 'boolean', default: 'false', description: 'Vai até as bordas do contêiner.' },
  ]),
}

export default doc
