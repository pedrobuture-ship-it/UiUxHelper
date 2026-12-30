import { Component, type ReactNode } from 'react'

/** Se um componente quebrar, só a janela dele mostra o aviso; o resto da mesa continua. */
export class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="loading" role="alert">
        <p>Este componente parou de funcionar.</p>
        <button type="button" onClick={() => this.setState({ failed: false })}>
          Abrir de novo
        </button>
      </div>
    )
  }
}
