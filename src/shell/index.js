import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './src/styles/index.css';

// Mount function for standalone development
const mount = (element) => {
  const root = ReactDOM.createRoot(element);
  root.render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
};

// If running in standalone mode (development)
if (process.env.NODE_ENV === 'development') {
  const devRoot = document.getElementById('root');
  if (devRoot) {
    mount(devRoot);
  }
}

export { mount };
