import { createRoot, type Root } from 'react-dom/client';
import React from 'react';
import App from './app';
import { setBaseURL } from './api/client';
import { store } from './store';
import { setTheme, type Theme } from './store/slices/themeSlice';
import { fetchUser } from './store/slices/userSlice';
import tailwindStyles from './index.css?inline';

export class MiniDashboardElement extends HTMLElement {
  private root: Root | null = null;

  static get observedAttributes() {
    return ['api-base', 'user-id', 'theme'];
  }

  connectedCallback() {
    // 1. Set up Shadow DOM
    const shadowRoot = this.attachShadow({ mode: 'open' });

    // 2. Inject Tailwind CSS inline so it works inside Shadow DOM
    const styleTag = document.createElement('style');
    styleTag.textContent = tailwindStyles;
    shadowRoot.appendChild(styleTag);

    // 3. Mount point for React
    const mountPoint = document.createElement('div');
    mountPoint.style.cssText = 'width:100%;height:100%;display:contents;';
    shadowRoot.appendChild(mountPoint);

    // 4. Apply attributes before React mounts
    const apiBase = this.getAttribute('api-base');
    if (apiBase) setBaseURL(apiBase);

    const theme = (this.getAttribute('theme') ?? 'dark') as Theme;
    store.dispatch(setTheme(theme));

    const userId = parseInt(this.getAttribute('user-id') ?? '1', 10);

    // 5. Mount React
    this.root = createRoot(mountPoint);
    this.root.render(
      React.createElement(App, { hostElement: this })
    );

    // Kick off user fetch with the correct userId
    store.dispatch(fetchUser(userId));
  }

  attributeChangedCallback(name: string, _oldVal: string | null, newVal: string | null) {
    if (!this.root || newVal === null) return;

    switch (name) {
      case 'theme':
        store.dispatch(setTheme(newVal as Theme));
        break;
      case 'api-base':
        setBaseURL(newVal);
        break;
      case 'user-id': {
        const id = parseInt(newVal, 10);
        if (!isNaN(id)) store.dispatch(fetchUser(id));
        break;
      }
    }
  }

  disconnectedCallback() {
    if (this.root) {
      setTimeout(() => this.root?.unmount(), 0);
    }
  }
}
