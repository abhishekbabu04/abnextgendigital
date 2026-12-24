import { Component } from 'react';

// Koi page/chunk load na ho (slow network ya error) to white screen ki jagah ye dikhta hai
export default class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e) { console.error(e); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mx-auto max-w-xl px-5 py-24 text-center">
        <h2 className="text-2xl font-bold">This page could not load</h2>
        <p className="mt-3 text-mute">This can happen on a slow or interrupted connection. Please try again.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => window.location.reload()} className="rounded-lg bg-lime px-5 py-3 text-sm font-semibold text-white">Reload page</button>
          <a href="/" className="rounded-lg border border-line px-5 py-3 text-sm font-semibold">Go to home</a>
        </div>
      </div>
    );
  }
}
