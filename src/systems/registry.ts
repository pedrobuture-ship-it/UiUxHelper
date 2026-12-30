import { antd } from './antd'
import { arco } from './arco'
import { astryx } from './astryx'
import { baseweb } from './baseweb'
import { carbon } from './carbon'
import { cloudscape } from './cloudscape'
import { fluent } from './fluent'
import { gestalt } from './gestalt'
import { govbr } from './govbr'
import { kumo } from './kumo'
import { nvidia } from './nvidia'
import { patternfly } from './patternfly'
import { primer } from './primer'
import { semi } from './semi'
import { spectrum } from './spectrum'
import { tdesign } from './tdesign'
import { ui5 } from './ui5'
import type { DesignSystem } from './types'

// Para adicionar uma empresa: crie src/systems/<id>/ e inclua aqui.
export const systems: DesignSystem[] = [
  fluent,
  primer,
  baseweb,
  carbon,
  govbr,
  astryx,
  cloudscape,
  spectrum,
  antd,
  patternfly,
  tdesign,
  arco,
  semi,
  ui5,
  kumo,
  nvidia,
  gestalt,
]

export function findComponent(systemId: string, componentId: string) {
  const system = systems.find((s) => s.id === systemId)
  const component = system?.components.find((c) => c.id === componentId)
  return system && component ? { system, component } : undefined
}
