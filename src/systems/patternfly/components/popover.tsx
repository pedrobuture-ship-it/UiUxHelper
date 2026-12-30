import { Button, Popover, type PopoverProps } from '@patternfly/react-core'
import { OutlinedQuestionCircleIcon } from '@patternfly/react-icons'
import { propTable } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { attr, example, icons, lines } from '../kit'

const positions: [string, string][] = [['top', 'Acima'], ['bottom', 'Abaixo'], ['left', 'Esquerda'], ['right', 'Direita'], ['auto', 'Automática']]

function Demo({ values }: { values: Values }) {
  return (
    <Popover
      headerContent={String(values.header) || undefined}
      bodyContent={String(values.body)}
      footerContent={values.footer ? <a href="https://www.patternfly.org/components/popover" target="_blank" rel="noreferrer">Saber mais</a> : undefined}
      position={values.position as PopoverProps['position']}
      triggerAction={values.hover ? 'hover' : 'click'}
      alertSeverityVariant={values.severity && values.severity !== 'none' ? (values.severity as PopoverProps['alertSeverityVariant']) : undefined}
      closeBtnAriaLabel="Fechar"
      aria-label={String(values.header) || 'Explicação'}
    >
      {values.trigger === 'icon' ? <Button variant="plain" aria-label="O que é isto?" icon={<OutlinedQuestionCircleIcon />} /> : <Button variant="secondary">O que é uma réplica?</Button>}
    </Popover>
  )
}

const doc: ComponentDoc = {
  controls: [
    txt('header', 'Título', 'Réplicas', { prop: 'headerContent' }),
    txt('body', 'Texto', 'Cópias iguais do serviço rodando ao mesmo tempo, para dividir o tráfego.', { prop: 'bodyContent' }),
    choice('position', 'Posição', 'top', positions, { prop: 'position' }),
    choice('trigger', 'Gatilho', 'button', [['button', 'Botão'], ['icon', 'Ícone de ajuda']]),
    choice('severity', 'Aviso', 'none', [['none', 'Nenhum'], ['info', 'Informação'], ['warning', 'Atenção'], ['danger', 'Perigo']], { prop: 'alertSeverityVariant' }),
    bool('footer', 'Link no rodapé', true, { prop: 'footerContent' }),
    bool('hover', 'Abrir ao passar o mouse', false, { prop: 'triggerAction' }),
  ],
  Preview: ({ values }) => <Demo key={`${values.hover}-${values.trigger}`} values={values} />,
  Usage: () => (
    <Usage
      intro={
        <>
          Uma caixa presa a um elemento, aberta por clique, para <b>explicar algo</b> com título, texto e até ações.
        </>
      }
      sections={[
        {
          title: 'Quanto texto',
          good: { caption: 'De uma a três frases.', node: <Demo values={{ header: 'Réplicas', body: 'Cópias do serviço que dividem o tráfego.', trigger: 'icon', position: 'bottom' }} /> },
          bad: { caption: 'Uma ou duas palavras cabem numa dica (Tooltip); um capítulo, na documentação.', node: <Demo values={{ header: '', body: 'Réplica: cópia.', trigger: 'icon', position: 'bottom' }} /> },
        },
      ]}
      tips={['Comum em rótulos de campos, títulos e cabeçalhos de coluna.', 'Para definir um termo, ícone de interrogação discreto.', 'Fecha no X, no Esc ou clicando fora.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Popover', 'Button'],
      extraImports: [icons(v.trigger === 'icon' && 'OutlinedQuestionCircleIcon')],
      body: lines(
        ['<Popover', 'header'],
        !!v.header && [`  headerContent=${attr(v.header)}`, 'header'],
        [`  bodyContent=${attr(v.body)}`, 'body'],
        !!v.footer && ['  footerContent={<a href="/ajuda">Saber mais</a>}', 'footer'],
        [`  position="${v.position}"`, 'position'],
        !!v.hover && ['  triggerAction="hover"', 'hover'],
        v.severity !== 'none' && [`  alertSeverityVariant="${v.severity}"`, 'severity'],
        '  closeBtnAriaLabel="Fechar"',
        '>',
        v.trigger === 'icon' ? ['  <Button variant="plain" aria-label="O que é isto?" icon={<OutlinedQuestionCircleIcon />} />', 'trigger'] : ['  <Button variant="secondary">O que é uma réplica?</Button>', 'trigger'],
        '</Popover>',
      ),
    }),
  props: propTable<PopoverProps>()([
    { name: 'bodyContent', type: 'ReactNode | (hide) => ReactNode', default: '—', description: 'Texto (obrigatório).' },
    { name: 'headerContent', type: 'ReactNode', default: '—', description: 'Título.' },
    { name: 'footerContent', type: 'ReactNode', default: '—', description: 'Rodapé, com links ou botões.' },
    { name: 'position', type: "'top' | 'bottom' | 'left' | 'right' | 'auto' …", default: "'top'", description: 'Lado preferido.' },
    { name: 'triggerAction', type: "'click' | 'hover'", default: "'click'", description: 'Como abre.' },
    { name: 'alertSeverityVariant', type: "'info' | 'warning' | 'danger' | 'success' | 'custom'", default: '—', description: 'Ícone e cor de aviso no título.' },
    { name: 'hasAutoWidth', type: 'boolean', default: 'false', description: 'Largura conforme o conteúdo.' },
    { name: 'closeBtnAriaLabel', type: 'string', default: "'Close'", description: 'Nome do botão de fechar.' },
  ]),
}

export default doc
