import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { glass, zIndex } from '@/styles/tokens';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  /** Component name for error reporting */
  componentName?: string;
  /** Callback when error is caught */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error Boundary with bilingual support and retry functionality
 * Wraps components to gracefully handle runtime errors
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log error for debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    // Call optional error callback
    this.props.onError?.(error, errorInfo);
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // Custom fallback if provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default bilingual error UI
      return (
        <div
          className="flex flex-col items-center justify-center min-h-[200px] p-6 rounded-xl"
          style={{
            background: glass.background.darker,
            backdropFilter: `blur(${glass.blur.lg})`,
            border: `1px solid ${glass.border.medium}`,
            zIndex: zIndex.modal,
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Something went wrong
              </h3>
              <p className="text-sm text-muted-foreground arabic">
                حدث خطأ ما
              </p>
            </div>
          </div>

          {this.props.componentName && (
            <p className="text-sm text-muted-foreground mb-2">
              Component: {this.props.componentName}
            </p>
          )}

          {this.state.error && (
            <p className="text-xs text-red-400/70 mb-4 max-w-md text-center font-mono">
              {this.state.error.message}
            </p>
          )}

          <div className="flex flex-col items-center gap-2">
            <Button
              onClick={this.handleRetry}
              variant="outline"
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
              <span className="arabic text-xs opacity-70">حاول مرة أخرى</span>
            </Button>

            <p className="text-xs text-muted-foreground mt-2">
              If the problem persists, please refresh the page
            </p>
            <p className="text-xs text-muted-foreground arabic">
              إذا استمرت المشكلة، يرجى تحديث الصفحة
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * HOC to wrap components with error boundary
 */
export function withErrorBoundary<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  componentName?: string
): React.FC<P> {
  const WithErrorBoundary: React.FC<P> = (props) => (
    <ErrorBoundary componentName={componentName}>
      <WrappedComponent {...props} />
    </ErrorBoundary>
  );

  WithErrorBoundary.displayName = `WithErrorBoundary(${componentName || WrappedComponent.displayName || 'Component'})`;

  return WithErrorBoundary;
}

export default ErrorBoundary;
