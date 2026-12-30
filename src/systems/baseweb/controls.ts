import { choice } from '../controls'

export const validation = choice('status', 'Validação', 'none', [['none', 'Nenhuma'], ['error', 'Erro'], ['positive', 'Certo']], { prop: 'error / positive' })
export const fieldSize = choice('size', 'Tamanho', 'default', [['mini', 'Mini'], ['compact', 'P'], ['default', 'M'], ['large', 'G']])
