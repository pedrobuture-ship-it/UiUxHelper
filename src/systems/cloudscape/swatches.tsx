import { Copy } from '../page'
import { jsName, token } from './tokens'

/** Amostras de cor lidas dos tokens; clicar copia o nome em JavaScript. */
export function Swatches({ names, dark }: { names: string[]; dark: boolean }) {
  const mode = dark ? 'dark' : 'light'
  return (
    <div className="colors">
      {names.map((name) => (
        <Copy key={name} text={jsName(name)} className="color">
          <span style={{ background: token(name, mode) }} />
          <b>{name.replace(/^color-/, '')}</b>
          <code>{token(name, mode)}</code>
        </Copy>
      ))}
    </div>
  )
}
