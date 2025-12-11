import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/fakeApi'
import './Login.css'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await api.login(username, password)
      if (result.success) {
        onLogin(result.user)
        navigate('/feed')
      } else {
        setError(result.error)
      }
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-left">
          <div className="phone-mockup"></div>
        </div>

        <div className="login-right">
          <div className="login-panel">
            <div className="logo">
              <img className="logo-img" src="/assets/logo.png" alt="Kalygram" />
            </div>

            <form onSubmit={handleSubmit}>
              <input
                placeholder="Telefone, usuário ou email"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                placeholder="Senha"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && <div className="error-message">{error}</div>}

              <button type="submit" disabled={loading}>
                {loading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>
          </div>

          <div className="infobox">
            <p>Não possui uma conta? <Link to="/signup">Cadastre-se</Link></p>
          </div>

          <div className="get-app-panel">
            <p>Obtenha o aplicativo.</p>
            <div className="app-buttons">
              <a href="#">
                <img src="/assets/appstore.png" alt="Baixe na AppStore" />
              </a>
              <a href="#">
                <img src="/assets/googleplay.png" alt="Baixe na Google Play" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <div className="footer-inner">
          <a href="#">Sobre</a>
          <a href="#">Suporte</a>
          <a href="#">Blog</a>
          <a href="#">Imprensa</a>
          <a href="#">API</a>
          <a href="#">Carreiras</a>
          <a href="#">Privacidade</a>
          <a href="#">Termos</a>
          <a href="#">Diretório</a>
          <a href="#">Perfis</a>
          <a href="#">Hashtags</a>
          <a href="#">Idioma</a>
          <div className="text-small">© 2024 Kalygram</div>
        </div>
      </footer>
    </div>
  )
}

export default Login

