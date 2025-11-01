// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Importa seu componente principal
import './layout.css';       // Importa seu CSS global (opcional)

// 1. Encontra o elemento raiz no DOM (document.getElementById('root'))
// 2. Cria uma raiz (root) do React para gerenciar as atualizações
// 3. Renderiza o componente <App /> dentro do <React.StrictMode>
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);