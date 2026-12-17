import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; fallback?: ReactNode; onError?: (error: Error) => void };

export default class ModelErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error) {
    this.props.onError?.(error);
  }
  render() {
    if (this.state.failed) {
      return (
        this.props.fallback ?? (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 bg-background"
          />
        )
      );
    }
    return this.props.children;
  }
}
