// src/main.jsx
// React 앱의 진입점 - index.html의 <div id="root">에 App을 마운트

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
