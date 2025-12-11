import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Header.css'

function Header({ user, onLogout }) {
  const [showMenu, setShowMenu] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  return (
    <header className="feed-header">
      <div className="header-container">
        <div className="header-logo">
          <img src="/assets/logo.png" alt="Kalygram" />
        </div>

        <div className="header-search">
          <input type="text" placeholder="Pesquisar" />
        </div>

        <div className="header-icons">
          <a href="#" className="header-icon">
            <svg aria-label="Página inicial" fill="#262626" height="24" viewBox="0 0 48 48" width="24">
              <path d="M45.5 48H30.1c-.8 0-1.5-.7-1.5-1.5V34.2c0-2.6-2.1-4.6-4.6-4.6s-4.6 2.1-4.6 4.6v12.3c0 .8-.7 1.5-1.5 1.5H2.5c-.8 0-1.5-.7-1.5-1.5V23c0-4.3 3.5-7.8 7.8-7.8h7.9c.8 0 1.5-.7 1.5-1.5s-.7-1.5-1.5-1.5h-7.9C10.1 12.2 5.1 17.2 5.1 23v23.5c0 .8.7 1.5 1.5 1.5h18.7V34.2c0-4.3 3.5-7.8 7.8-7.8s7.8 3.5 7.8 7.8v12.3h5.7c.8 0 1.5-.7 1.5-1.5V23c0-4.3-3.5-7.8-7.8-7.8H26.9c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5h12.9c5.8 0 10.5 4.7 10.5 10.5v23.5c0 .8-.7 1.5-1.5 1.5z"></path>
            </svg>
          </a>
          <a href="#" className="header-icon">
            <svg aria-label="Mensagens" fill="#262626" height="24" viewBox="0 0 48 48" width="24">
              <path d="M47.8 3.8c-.3-.5-.8-.8-1.3-.8h-45C.9 3.1.3 3.5.1 4S0 5.2.4 5.7l15.9 15.6 5.5 22.6c.1.6.6 1 1.2 1.1h.2c.5 0 1-.3 1.3-.7l23.2-39c.4-.4.4-1 .1-1.5zM5.2 6.1h35.5L18 18.7 5.2 6.1zm18.7 33.6l-4.4-18.4L42.4 8.6 23.9 39.7z"></path>
            </svg>
          </a>
          <a href="#" className="header-icon">
            <svg aria-label="Nova publicação" fill="#262626" height="24" viewBox="0 0 48 48" width="24">
              <path d="M31.8 48H16.2c-6.6 0-11.8-5.3-11.8-11.8V16.2C4.4 9.6 9.6 4.4 16.2 4.4h15.6c6.6 0 11.8 5.3 11.8 11.8v20c0 6.5-5.2 11.8-11.8 11.8zm-15.6-40c-4.5 0-8.2 3.7-8.2 8.2v20c0 4.5 3.7 8.2 8.2 8.2h15.6c4.5 0 8.2-3.7 8.2-8.2V16.2c0-4.5-3.7-8.2-8.2-8.2H16.2z"></path>
              <path d="M36.3 25.5H11.7c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5h24.6c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5z"></path>
              <path d="M24 37.8c-.8 0-1.5-.7-1.5-1.5V11.7c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v24.6c0 .8-.7 1.5-1.5 1.5z"></path>
            </svg>
          </a>
          <a href="#" className="header-icon">
            <svg aria-label="Encontrar pessoas" fill="#262626" height="24" viewBox="0 0 48 48" width="24">
              <path clipRule="evenodd" d="M24 0C10.8 0 0 10.8 0 24s10.8 24 24 24 24-10.8 24-24S37.2 0 24 0zm0 45C12.4 45 3 35.6 3 24S12.4 3 24 3s21 9.4 21 21-9.4 21-21 21zm10.2-33.2l-14.8 20c-1.3 1.7-3.3 2.7-5.4 2.7H9l9.5-12.2c1-1.3 2.5-2.1 4.1-2.1 1.9 0 3.7.9 4.9 2.5l5.7 7.4zm-7.4 9.6l-8.3-10.8c-.6-.8-1.6-1.3-2.6-1.3-1 0-2 .4-2.6 1.1L6 28h7.1c.8 0 1.6-.3 2.2-.8l8.3-10.8 6.2 8.1zm-2.1 2.7l-1.5-2c-.3-.4-.8-.6-1.3-.6s-1 .2-1.3.6l-4.2 5.5h8.3l-1.5-2z" fillRule="evenodd"></path>
            </svg>
          </a>
          <a href="#" className="header-icon">
            <svg aria-label="Atividade" fill="#262626" height="24" viewBox="0 0 48 48" width="24">
              <path d="M34.6 6.1c5.7 0 10.4 5.2 10.4 11.5 0 6.8-5.9 11-11.5 16S25 41.3 24 41.9c-1.1-.7-4.7-4-9.5-8.3-5.7-5-11.5-9.2-11.5-16C3 11.3 7.7 6.1 13.4 6.1c4.2 0 6.5 2 8.1 4.3 1.9 2.6 2.2 3.9 2.5 3.9.3 0 .6-1.3 2.5-3.9 1.6-2.3 3.9-4.3 8.1-4.3m0-3c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1 1.9 1.5l1.9 1.4c2.5 1.9 5.1 3.9 7.6 6l1.7 1.6c1.4 1.3 3.4 1.3 4.8 0l1.7-1.6c2.5-2.1 5.1-4.1 7.6-6l1.9-1.4c.6-.5 1.3-1 1.9-1.5C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z"></path>
            </svg>
          </a>
          <div className="header-profile" onClick={() => setShowMenu(!showMenu)}>
            <img src={user.avatar} alt={user.name} />
            {showMenu && (
              <div className="profile-menu">
                <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                  Sair
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

