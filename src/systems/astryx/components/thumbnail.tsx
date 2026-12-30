import { Thumbnail, type ThumbnailProps } from '@astryxdesign/core/Thumbnail'
import { flag, jsx, line, propTable, str } from '../../code'
import { bool, choice, txt } from '../../controls'
import type { ComponentDoc } from '../../types'
import { Usage } from '../../usage'
import { picture } from '../data'
import { example } from '../kit'

const doc: ComponentDoc = {
  controls: [
    txt('label', 'Nome do arquivo', 'serra.png'),
    bool('src', 'Com imagem', true),
    bool('isLoading', 'Carregando'),
    bool('onClick', 'Clicável'),
    bool('onRemove', 'Removível', true),
    choice('showRemoveOn', 'Botão de remover', 'hover', [['hover', 'Ao apontar'], ['always', 'Sempre']]),
    bool('isDisabled', 'Desativado'),
  ],
  Preview: ({ values }) => (
    <Thumbnail
      label={String(values.label)}
      src={values.src ? picture('#9fd3c7', '#35736a') : undefined}
      alt={values.src ? 'Desenho de uma montanha ao sol' : undefined}
      isLoading={values.isLoading as boolean}
      onClick={values.onClick ? () => {} : undefined}
      onRemove={values.onRemove ? () => {} : undefined}
      showRemoveOn={values.showRemoveOn as ThumbnailProps['showRemoveOn']}
      isDisabled={values.isDisabled as boolean}
    />
  ),
  Usage: () => (
    <Usage
      intro={<>Thumbnail é a <b>miniatura quadrada de uma imagem anexada</b>, com estados de envio e remoção.</>}
      sections={[
        {
          title: 'Só para imagens',
          good: { caption: 'Foto anexada, com nome.', node: <Thumbnail label="praia.png" src={picture('#8ecbff', '#c9a86a')} alt="Praia" /> },
          bad: { caption: 'PDF ou planilha pedem um anexo com ícone de arquivo.', node: <Thumbnail label="contrato.pdf" /> },
        },
      ]}
      tips={['Com onClick, abra um Lightbox para ver a imagem.']}
    />
  ),
  code: (v) =>
    example({
      imports: ['Thumbnail'],
      body: jsx('Thumbnail', [
        str('label', v.label),
        flag('src', v.src, 'src="/anexos/serra.png"'),
        flag('src', v.src, 'alt="Montanha ao sol"'),
        flag('isLoading', v.isLoading),
        flag('onClick', v.onClick, 'onClick={() => {}}'),
        flag('onRemove', v.onRemove, 'onRemove={() => {}}'),
        v.showRemoveOn !== 'hover' && line(`showRemoveOn="${v.showRemoveOn}"`, 'showRemoveOn'),
        flag('isDisabled', v.isDisabled),
      ]),
    }),
  props: propTable<ThumbnailProps>()([
    { name: 'label', type: 'string', default: '—', description: 'Nome do arquivo; aparece em dica.' },
    { name: 'src', type: 'string', default: '—', description: 'Imagem.' },
    { name: 'alt', type: 'string', default: '—', description: 'Descrição; sem ele a imagem é decorativa.' },
    { name: 'isLoading', type: 'boolean', default: 'false', description: 'Esqueleto ou indicador de envio.' },
    { name: 'onClick', type: '(e) => void', default: '—', description: 'Abrir.' },
    { name: 'onRemove', type: '(e) => void', default: '—', description: 'Botão de remover.' },
    { name: 'showRemoveOn', type: "'always' | 'hover'", default: "'hover'", description: 'Quando mostrar o botão.' },
    { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Apaga e ignora o ponteiro.' },
  ]),
}

export default doc
