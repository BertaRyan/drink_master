import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import GlobalContext from "./GlobalContext"
import { ToastContainer } from 'react-toastify';

import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <GlobalContext>
    <App />
      <ToastContainer position="top-center" autoClose={1500} />
    </GlobalContext>
  </React.StrictMode>
);
