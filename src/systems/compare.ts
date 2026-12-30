import { findComponent, systems } from './registry'
import { similarGroups } from './similar'

const groups = similarGroups.map((line) => line.split(' '))

/** Itens parecidos nas outras empresas, na ordem das pastas. */
export function similar(systemId: string, componentId: string) {
  const self = `${systemId}/${componentId}`
  const refs = new Set(groups.filter((g) => g.includes(self)).flat())
  return systems
    .filter((s) => s.id !== systemId)
    .flatMap((s) => [...refs].filter((ref) => ref.startsWith(`${s.id}/`)))
    .flatMap((ref) => findComponent(...(ref.split('/') as [string, string])) ?? [])
}
