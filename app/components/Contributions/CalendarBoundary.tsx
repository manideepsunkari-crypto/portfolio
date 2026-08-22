"use client";

import { Component, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
};

type State = { hasError: boolean };

// react-github-calendar throws instead of failing gracefully when a given
// year has zero contributions (e.g. a brand new GitHub account). Without
// this boundary, that uncaught error crashes the whole page.
class CalendarBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("GitHub calendar failed to render:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

export default CalendarBoundary;