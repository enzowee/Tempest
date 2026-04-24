import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

if (import.meta.env.PROD) {
  const blockEvent = (event) => {
    event.preventDefault()
    event.stopPropagation()
  }

  const onKeyDown = (event) => {
    const key = event.key.toLowerCase()
    const isDevToolsShortcut =
      key === 'f12' ||
      (event.ctrlKey && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
      (event.ctrlKey && key === 'u')

    if (isDevToolsShortcut) {
      blockEvent(event)
    }
  }

  window.addEventListener('contextmenu', blockEvent)
  window.addEventListener('keydown', onKeyDown, true)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
