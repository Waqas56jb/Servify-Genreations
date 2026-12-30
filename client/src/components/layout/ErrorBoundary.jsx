import { Component } from 'react'

// Safety net: if a page crashes, show a friendly screen instead of a blank page.
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Servify page error:', error, info.componentStack)
  }

  componentDidUpdate(prev) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="crash">
        <span className="logo__mark">S</span>
        <h1>Something went wrong</h1>
        <p className="muted">Please reload the page. Your chats and orders are safe.</p>
        <div className="crash__btns">
          <button className="btn btn--orange" onClick={() => window.location.reload()}>Reload page</button>
          <a href="/" className="btn btn--outline">Go to home</a>
        </div>
      </div>
    )
  }
}
