import { useState } from 'react'
import { choice, bool, range } from '../../controls'
import type { ComponentDoc, Values } from '../../types'
import { Usage } from '../../usage'
import { markup } from '../kit'

const names = ['Seus dados', 'Endereço', 'Documentos', 'Revisão', 'Protocolo']
const icons = ['user', 'map-marker-alt', 'file', 'check', 'receipt']

// Não há componente React: é o HTML do GOV.BR, com o passo atual guardado no React.
function Steps({ values, start = 2, count = Number(values.count) }: { values: Values; start?: number; count?: number }) {
  const [current, setCurrent] = useState(start)
  const at = Math.min(current, count)
  const type = String(values.type)
  return (
    <nav className={values.vertical ? 'br-step vertical' : 'br-step'} data-label={values.vertical ? 'right' : 'bottom'} data-type={type === 'text' || type === 'simple' ? type : undefined} style={values.vertical ? { height: count * 72 } : undefined}>
      <div className="step-progress" aria-label="Etapas">
        {names.slice(0, count).map((name, i) => (
          <button
            key={name}
            type="button"
            className={i + 1 === at ? 'step-progress-btn active' : 'step-progress-btn'}
            onClick={() => setCurrent(i + 1)}
            aria-current={i + 1 === at ? 'step' : undefined}
            data-alert={values.alert && i === 0 ? 'success' : undefined}
            {...{ 'step-num': type === 'text' ? `${i + 1}/${count}` : i + 1 }}
          >
            <span className="step-info">{name}</span>
            {type === 'icon' && <i className={`step-icon fas fa-${icons[i]}`} aria-hidden="true" />}
            {values.alert && i === 0 && <span className="step-alert" />}
          </button>
        ))}
      </div>
    </nav>
  )
}

const doc: ComponentDoc = {
  controls: [
    choice('type', 'Formato', 'number', [
      ['number', 'Número'],
      ['icon', 'Ícone'],
      ['text', 'Fração', 'Mostra "2/4" em cada passo.'],
      ['simple', 'Simples'],
    ], { prop: 'data-type' }),
    range('count', 'Passos', 4, [2, 5, 1], { prop: false }),
    bool('vertical', 'Vertical', false, { prop: 'class' }),
    bool('alert', 'Aviso no 1º passo', false, { prop: 'data-alert' }),
  ],
  Preview: ({ values }) => (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <Steps values={values} />
    </div>
  ),
  Usage: () => (
    <Usage
      intro={
        <>
          Step mostra <b>em que etapa</b> de um processo a pessoa está e quantas faltam. Só indica e permite saltar; o conteúdo é seu.
        </>
      }
      sections={[
        {
          title: 'Rótulos',
          good: { caption: 'Cada passo diz o que se faz nele.', node: <Steps values={{ type: 'number' }} count={3} /> },
          bad: {
            caption: 'Sem rótulo, não se sabe o que vem.',
            node: <p>① ② ③ ④ ⑤ ⑥ ⑦</p>,
          },
        },
      ]}
      tips={['De três a cinco passos.', 'Se o componente React do Wizard já traz o conteúdo e os botões, prefira ele.']}
    />
  ),
  code: (v) => {
    const at = 2
    return markup(
      [`<nav className="br-step${v.vertical ? ' vertical' : ''}" data-label="${v.vertical ? 'right' : 'bottom'}"${v.type === 'text' || v.type === 'simple' ? ` data-type="${v.type}"` : ''}>`, v.vertical ? 'vertical' : 'type'],
      '  <div className="step-progress" aria-label="Etapas">',
      ...names.slice(0, Number(v.count)).flatMap((name, i): [string, string][] => [
        [`    <button className="step-progress-btn${i + 1 === at ? ' active' : ''}" type="button" step-num="${v.type === 'text' ? `${i + 1}/${v.count}` : i + 1}"${v.alert && i === 0 ? ' data-alert="success"' : ''}>`, i === 0 ? 'alert' : 'count'],
        [`      <span className="step-info">${name}</span>`, 'count'],
        ...(v.type === 'icon' ? [[`      <i className="step-icon fas fa-${icons[i]}" />`, 'type'] as [string, string]] : []),
        ...(v.alert && i === 0 ? [['      <span className="step-alert" />', 'alert'] as [string, string]] : []),
        ['    </button>', 'count'],
      ]),
      '  </div>',
      '</nav>',
    )
  },
  props: [
    { name: 'data-type', type: "'text' | 'simple'", default: '—', description: 'Sem ele, o passo mostra número (ou o ícone).' },
    { name: 'data-label', type: "'top' | 'bottom' | 'left' | 'right'", default: '—', description: 'Onde fica o rótulo.' },
    { name: 'class="vertical"', type: 'classe', default: '—', description: 'Passos em coluna.' },
    { name: 'class="active"', type: 'classe no botão', default: '—', description: 'Marca o passo atual.' },
    { name: 'data-alert', type: "'success' | 'info' | 'warning' | 'danger'", default: '—', description: 'Situação de um passo.' },
  ],
}

export default doc
