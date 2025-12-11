import './Sidebar.css'

function Sidebar({ user, suggestions }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <img src={user.avatar} alt={user.name} />
        <div className="sidebar-profile-info">
          <div className="sidebar-username">{user.username}</div>
          <div className="sidebar-name">{user.name}</div>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-header">
          <span>Sugestões para você</span>
          <a href="#">Ver tudo</a>
        </div>
        <div className="sidebar-suggestions">
          {suggestions.map(suggestion => (
            <div key={suggestion.id} className="sidebar-suggestion">
              <img src={suggestion.avatar} alt={suggestion.username} />
              <div className="sidebar-suggestion-info">
                <div className="sidebar-username">{suggestion.username}</div>
                {suggestion.mutual && (
                  <div className="sidebar-mutual">Segue você</div>
                )}
              </div>
              <a href="#" className="sidebar-follow">Seguir</a>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-links">
          <a href="#">Sobre</a>
          <a href="#">Ajuda</a>
          <a href="#">Imprensa</a>
          <a href="#">API</a>
          <a href="#">Carreiras</a>
          <a href="#">Privacidade</a>
          <a href="#">Termos</a>
          <a href="#">Localizações</a>
          <a href="#">Idioma</a>
        </div>
        <div className="sidebar-copyright">© 2024 Kalygram</div>
      </div>
    </aside>
  )
}

export default Sidebar

