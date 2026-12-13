import React from 'react';
import { ServerError500 } from './ServerError500';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorRef: string;
}

/**
 * Top-level React Error Boundary so any unexpected runtime/network render crash
 * gracefully presents the themed HTTP 500 experience instead of a blank screen.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorRef: '' };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    const now = new Date();
    const ref = `APP-500-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
    return { hasError: true, errorRef: ref };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Unhandled application error captured by ErrorBoundary:', error, info.componentStack);
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorRef: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ServerError500
          errorRef={this.state.errorRef}
          onRetry={this.handleRecover}
          onGoHome={() => {
            this.setState({ hasError: false, errorRef: '' });
            window.history.replaceState({}, '', '/');
          }}
        />
      );
    }
    return this.props.children;
  }
}
