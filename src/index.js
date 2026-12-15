import React from 'react';
import { createRoot } from 'react-dom/client';
import 'normalize.css';
import './styles.css';
import App from './App';
import { trackEditorView } from './App/Lib/analytics.js';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
const rootElement = document.getElementById('root');

// [Prevent] The redirect of file drop
window.addEventListener('drop', (e) => e.preventDefault(), true);
window.addEventListener('dragover', (e) => e.preventDefault(), true);
window.addEventListener('beforeunload', (e) => {
  const msg = 'Please check and backup the change before refresh or leave.';
  return ((e || window.event).returnValue = msg);
});

const root = createRoot(rootElement);
trackEditorView();
root.render(React.createElement(App));
serviceWorkerRegistration.register().catch(() => {});
