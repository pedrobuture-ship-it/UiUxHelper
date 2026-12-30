/** Recursos inventados, usados nos exemplos de coleções. */
export interface Instance {
  id: string
  name: string
  state: 'ligada' | 'parada' | 'erro'
  type: string
  region: string
  cpu: number
}

export const instances: Instance[] = [
  { id: 'i-001', name: 'web-01', state: 'ligada', type: 'pequena', region: 'sul', cpu: 42 },
  { id: 'i-002', name: 'web-02', state: 'ligada', type: 'pequena', region: 'sul', cpu: 37 },
  { id: 'i-003', name: 'fila-01', state: 'parada', type: 'média', region: 'leste', cpu: 0 },
  { id: 'i-004', name: 'dados-01', state: 'ligada', type: 'grande', region: 'leste', cpu: 71 },
  { id: 'i-005', name: 'dados-02', state: 'erro', type: 'grande', region: 'europa', cpu: 93 },
  { id: 'i-006', name: 'testes-01', state: 'parada', type: 'pequena', region: 'europa', cpu: 0 },
]
