import { Component } from "react";

export default class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn("The 3D scene could not load:", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}