"use client";

import React from "react";

type Props = {
  children: React.ReactNode;
  onError?: (error: string) => void;
};

type State = {
  hasError: boolean;
  error: string | null;
};

export class PlayerErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error: error.message };
  }

  componentDidCatch(error: Error) {
    this.props.onError?.(error.message);
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-red-800 bg-red-950/30 p-8 text-center">
          <div className="mb-2 text-sm font-medium text-red-400">
            Component Error
          </div>
          <pre className="mb-4 max-w-full overflow-auto rounded bg-red-950 p-3 text-xs text-red-300">
            {this.state.error}
          </pre>
          <button
            onClick={this.reset}
            className="rounded-md bg-zinc-700 px-3 py-1.5 text-xs text-zinc-200 hover:bg-zinc-600"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
