import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { layCoChu, datCoChu } from './fontSize'

// Áp cỡ chữ đã chọn trước khi vẽ trang (tránh nháy)
datCoChu(layCoChu())
import { handleSsoCallback, getSsoToken, startSsoLogin } from './sso'

const root = () => ReactDOM.createRoot(document.getElementById('root'))

// Mọi trang đều bắt buộc đăng nhập SSO tuandv.id.vn (Keycloak):
// 1) vừa quay về từ Keycloak (?code=...) → đổi code lấy token;
// 2) chưa có phiên hợp lệ → chuyển sang trang đăng nhập Keycloak (quay lại đúng trang sau đó).
// Giới hạn 3 lần chuyển liên tiếp để không lặp vô hạn nếu Keycloak lỗi.
;(async () => {
  let error = ''
  try {
    if (await handleSsoCallback()) sessionStorage.setItem('kd_sso_new', '1')
  } catch (e) {
    error = e.message
  }
  if (await getSsoToken()) {
    sessionStorage.removeItem('kd_sso_tries')
    root().render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
    return
  }
  const tries = +(sessionStorage.getItem('kd_sso_tries') || 0)
  if (tries < 3) {
    sessionStorage.setItem('kd_sso_tries', String(tries + 1))
    return startSsoLogin()
  }
  sessionStorage.removeItem('kd_sso_tries')
  root().render(
    <div style={{ maxWidth: 420, margin: '20vh auto', textAlign: 'center', fontFamily: 'system-ui', padding: 16 }}>
      <p>Không đăng nhập được vào hệ thống SSO tuandv.id.vn.{error && <><br /><small>{error}</small></>}</p>
      <button onClick={() => startSsoLogin()} style={{ padding: '8px 16px', marginTop: 8 }}>Thử đăng nhập lại</button>
    </div>,
  )
})()
