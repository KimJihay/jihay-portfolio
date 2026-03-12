import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css' // THIS LINE MUST BE ABOVE App
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)