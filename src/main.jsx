import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { handleSsoCallback } from './sso'

// Nếu vừa quay về từ trang đăng nhập SSO (?code=...), đổi code lấy token trước khi render.
handleSsoCallback()
  .then((justLoggedIn) => { if (justLoggedIn) sessionStorage.setItem('kd_sso_new', '1') })
  .catch((e) => console.warn('SSO:', e.message))
  .finally(() => {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  })
