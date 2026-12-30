// Stepper de etapas. Não faz parte do Fluent 2: é montado com os tokens dele.
import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import { CheckmarkRegular, DismissRegular } from '@fluentui/react-icons'

export interface Step {
  label: string
  description?: string
}

export interface StepperProps {
  steps: Step[]
  /** Etapa atual, a partir de 0. Igual a steps.length quando tudo foi concluído. */
  current: number
  orientation?: 'horizontal' | 'vertical'
  size?: 'small' | 'medium'
  /** Marca a etapa atual com erro. */
  error?: boolean
  /** Quando informado, as etapas concluídas viram botões. */
  onStepSelect?: (index: number) => void
  'aria-label'?: string
}

const useStyles = makeStyles({
  root: {
    display: 'flex',
    width: '100%',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
    color: tokens.colorNeutralForeground1,
    fontFamily: tokens.fontFamilyBase,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
    '--size': '32px',
  },
  small: { fontSize: tokens.fontSizeBase200, lineHeight: tokens.lineHeightBase200, '--size': '24px' },
  // permite que os rótulos respondam à largura do stepper, não à da tela
  horizontal: { containerType: 'inline-size' },
  vertical: { flexDirection: 'column', width: 'auto' },

  step: { position: 'relative', flex: '1 1 0', minWidth: 0 },
  stepVertical: { flexGrow: 0, flexBasis: 'auto', paddingBottom: tokens.spacingVerticalXL, ':last-child': { paddingBottom: 0 } },

  // linha até a próxima etapa
  line: {
    position: 'absolute',
    top: 'calc(var(--size) / 2 - 1px)',
    insetInlineStart: 'calc(50% + var(--size) / 2 + 4px)',
    width: 'calc(100% - var(--size) - 8px)',
    height: '2px',
    backgroundColor: tokens.colorNeutralStroke2,
  },
  lineVertical: {
    top: 'calc(var(--size) + 4px)',
    bottom: '4px',
    insetInlineStart: 'calc(var(--size) / 2 - 1px)',
    width: '2px',
    height: 'auto',
  },
  lineDone: { backgroundColor: tokens.colorCompoundBrandStroke },

  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: tokens.spacingVerticalXS,
    width: '100%',
    padding: 0,
    border: 'none',
    background: 'none',
    color: 'inherit',
    font: 'inherit',
    textAlign: 'center',
  },
  contentVertical: { flexDirection: 'row', alignItems: 'flex-start', gap: tokens.spacingHorizontalM, textAlign: 'start' },
  button: {
    cursor: 'pointer',
    borderRadius: tokens.borderRadiusMedium,
    ':focus-visible': { outline: `2px solid ${tokens.colorStrokeFocus2}`, outlineOffset: '2px' },
  },

  marker: {
    display: 'grid',
    placeItems: 'center',
    flexShrink: 0,
    boxSizing: 'border-box',
    width: 'var(--size)',
    height: 'var(--size)',
    borderRadius: tokens.borderRadiusCircular,
    border: `${tokens.strokeWidthThick} solid ${tokens.colorNeutralStroke1}`,
    color: tokens.colorNeutralForeground3,
    fontWeight: tokens.fontWeightSemibold,
  },
  done: {
    border: `${tokens.strokeWidthThick} solid ${tokens.colorCompoundBrandBackground}`,
    backgroundColor: tokens.colorCompoundBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
  },
  active: {
    border: `${tokens.strokeWidthThick} solid ${tokens.colorCompoundBrandStroke}`,
    color: tokens.colorBrandForeground1,
  },
  invalid: {
    border: `${tokens.strokeWidthThick} solid ${tokens.colorPaletteRedBorder2}`,
    color: tokens.colorPaletteRedForeground1,
  },

  text: { display: 'flex', flexDirection: 'column', minWidth: 0, overflowWrap: 'break-word' },
  textVertical: { paddingTop: 'calc((var(--size) - 20px) / 2)' },
  label: {
    fontWeight: tokens.fontWeightSemibold,
    '@container (max-width: 420px)': { fontSize: tokens.fontSizeBase200 },
  },
  upcoming: { color: tokens.colorNeutralForeground3, fontWeight: tokens.fontWeightRegular },
  description: { color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase200 },
  hidden: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' },
})

export function Stepper({ steps, current, orientation = 'horizontal', size = 'medium', error, onStepSelect, ...rest }: StepperProps) {
  const s = useStyles()
  const vertical = orientation === 'vertical'

  return (
    <ol className={mergeClasses(s.root, size === 'small' && s.small, vertical ? s.vertical : s.horizontal)} {...rest}>
      {steps.map((step, i) => {
        const done = i < current
        const active = i === current
        const invalid = active && error
        const clickable = done && !!onStepSelect
        const Content = clickable ? 'button' : 'div'
        return (
          <li key={step.label} className={mergeClasses(s.step, vertical && s.stepVertical)} aria-current={active ? 'step' : undefined}>
            {i < steps.length - 1 && <span aria-hidden className={mergeClasses(s.line, vertical && s.lineVertical, done && s.lineDone)} />}
            <Content
              className={mergeClasses(s.content, vertical && s.contentVertical, clickable && s.button)}
              {...(clickable ? { type: 'button' as const, onClick: () => onStepSelect(i) } : {})}
            >
              <span aria-hidden className={mergeClasses(s.marker, done && s.done, active && s.active, invalid && s.invalid)}>
                {done ? <CheckmarkRegular /> : invalid ? <DismissRegular /> : i + 1}
              </span>
              <span className={mergeClasses(s.text, vertical && s.textVertical)}>
                <span className={mergeClasses(s.label, !done && !active && s.upcoming)}>{step.label}</span>
                {step.description && <span className={s.description}>{step.description}</span>}
                {done && <span className={s.hidden}>(concluída)</span>}
                {invalid && <span className={s.hidden}>(com erro)</span>}
              </span>
            </Content>
          </li>
        )
      })}
    </ol>
  )
}
