import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="glass-strong p-8 rounded-2xl max-w-md text-center">
            <div className="text-6xl mb-4">🌊</div>
            <h1 className="text-3xl font-bold mb-4 text-warning-red">
              Oops! Something went wrong
            </h1>
            <p className="text-cyan-light mb-6">
              The ocean waves got a bit rough. Please refresh the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-glow to-bio-cyan text-deep-blue font-bold hover:shadow-lg transition-smooth"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
