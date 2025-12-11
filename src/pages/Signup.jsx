import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/fakeApi'
import './Signup.css'

function Signup({ onLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    username: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await api.signup(formData)
      if (result.success) {
        onLogin(result.user)
        navigate('/feed')
      } else {
        setError(result.error)
      }
    } catch (err) {
      setError('Erro ao cadastrar. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        <div className="signup-panel">
          <div className="logo">
            <img className="logo-img" src="/assets/logo.png" alt="Kalygram" />
          </div>

          <div className="message">
            <span>Cadastre-se para ver fotos e vídeos dos seus amigos.</span>
          </div>

          <button className="cta-button" type="button">
            Entrar com Facebook
          </button>

          <div className="divisor-container">
            <div className="line"></div>
            <div className="divisor-tag">ou</div>
            <div className="line"></div>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              placeholder="Número de celular ou email"
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              placeholder="Nome completo"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              placeholder="Username"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
            <input
              placeholder="Senha"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
            />

            {error && <div className="error-message">{error}</div>}

            <button type="submit" disabled={loading}>
              {loading ? 'Cadastrando...' : 'Cadastrar'}
            </button>
          </form>
        </div>

        <div className="infobox">
          <p>Tem uma conta? <Link to="/login">Conecte-se</Link></p>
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

export default Signup

