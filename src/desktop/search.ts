import { systems } from '../systems/registry'
import type { ComponentEntry, DesignSystem } from '../systems/types'

/** Uma pasta (sem `component`) ou um item dela. */
export interface Result {
  system: DesignSystem
  component?: ComponentEntry
}

/** Compara texto sem acentos nem maiúsculas. */
export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

// Os nomes dos componentes são em inglês: quem busca em português também precisa achar.
const synonyms: Record<string, string> = {
  abas: 'tab', aviso: 'toast banner notification message', arvore: 'tree', avatar: 'avatar persona', barra: 'progress toolbar actionbar',
  botao: 'button', caixa: 'checkbox', calendario: 'calendar date', campo: 'input field', carregando: 'spinner skeleton loading',
  cartao: 'card tile', cor: 'color', data: 'date calendar', dica: 'tooltip', etiqueta: 'tag label badge', foto: 'avatar image',
  gaveta: 'drawer', icone: 'icon', imagem: 'image', interruptor: 'switch toggle', janela: 'dialog modal', lista: 'list',
  menu: 'menu', paginacao: 'pagination', passos: 'stepper progressindicator', selecao: 'select dropdown combobox',
  tabela: 'table', texto: 'text', trilha: 'breadcrumb', letra: 'typography tipografia', fonte: 'typography tipografia',
}

/** O termo digitado e, se ele começa uma palavra da lista, os equivalentes em inglês. */
export const expand = (term: string) => [
  term,
  ...(term.length < 3 ? [] : Object.entries(synonyms).flatMap(([word, names]) => (word.startsWith(term) ? names.split(' ') : []))),
]

const compact = (s: string) => s.replace(/[\s-]/g, '')

function score(term: string, name: string, owner: string, extra: string, description: string) {
  if (name === term) return 100
  if (compact(name).startsWith(compact(term))) return 80
  if (name.split(' ').some((word) => word.startsWith(term))) return 60
  if (owner.includes(term)) return 20
  // Trecho no meio, categoria e descrição pedem quatro letras: “cor” acharia “accordion” e “corporativo”.
  if (term.length < 4) return 0
  if (compact(name).includes(compact(term))) return 40
  if (extra.includes(term)) return 10
  return description.includes(term) ? 5 : 0
}

const index = systems.flatMap((system) =>
  [undefined, ...system.components].map((component) => ({
    system,
    component,
    name: normalize(component?.name ?? system.name),
    owner: normalize(`${system.name} ${system.vendor}`),
    extra: normalize(`${component?.category ?? ''} ${system.group}`),
    description: normalize(component?.description ?? ''),
  })),
)

/** Sem texto, lista as pastas. Com texto, todas as palavras precisam casar; o melhor nome vem primeiro. */
export function search(query: string, favorites: string[] = []): Result[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  // As favoritas vêm primeiro; o resto mantém a ordem das pastas.
  const starred = (id: string) => Number(favorites.includes(id))
  if (!terms.length) return [...systems].sort((a, b) => starred(b.id) - starred(a.id)).map((system) => ({ system }))
  return index
    .map((item) => {
      // Um equivalente vale um pouco menos que a palavra digitada.
      const points = terms.map((term) => Math.max(...expand(term).map((t, i) => score(t, item.name, item.owner, item.extra, item.description) * (i ? 0.9 : 1))))
      return { item, total: points.includes(0) ? 0 : points.reduce((a, b) => a + b, 0) }
    })
    .filter((r) => r.total > 0)
    .sort((a, b) => b.total - a.total)
    .map(({ item: { system, component } }) => ({ system, component }))
}
