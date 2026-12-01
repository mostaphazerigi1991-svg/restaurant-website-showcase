import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application ErrorBoundary:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF6F0] text-[#1B1114] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#2A1118]/15 p-8 space-y-4">
            <p className="text-xs text-[#8C5812] font-semibold tracking-wide">
              Service Notice
            </p>
            <h2 className="font-serif text-3xl text-[#2A1118]">
              Unable to complete request
            </h2>
            <p className="text-sm text-[#524448] leading-relaxed">
              We encountered a temporary data or permission error while loading this view. Please reload the page or try again shortly.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#2A1118] text-[#FAF6F0] text-sm font-medium hover:bg-[#3B1822] transition-colors cursor-pointer"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
