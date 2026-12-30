import { fluent } from './fluent'
import type { DesignSystem } from './types'

// Para adicionar uma empresa: crie src/systems/<id>/ e inclua aqui.
export const systems: DesignSystem[] = [fluent]

export function findComponent(systemId: string, componentId: string) {
  const system = systems.find((s) => s.id === systemId)
  const component = system?.components.find((c) => c.id === componentId)
  return system && component ? { system, component } : undefined
}
