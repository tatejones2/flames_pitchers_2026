import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/900.css';
import { MotionConfig } from 'framer-motion';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { PLAYERS } from './data/players';
import './styles/tokens.css';
import './styles/global.css';

if (import.meta.env.DEV) {
  import('./lib/validateSchedule').then(({ validateSchedule }) => PLAYERS.forEach(validateSchedule));
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>,
);
