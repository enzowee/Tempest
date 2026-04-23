function TopNav({ currentPath, onNavigate }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-brand" aria-label="Brand">
          <img src="/tempest-logo.png" alt="TEMPEST" className="topbar-logo" />
        </div>

        <nav className="topbar-nav" aria-label="Main navigation">
          <button type="button" className={`topbar-link${currentPath === '/' ? ' active' : ''}`} onClick={() => onNavigate('/')}>
            Home
          </button>
          <button type="button" className={`topbar-link${currentPath.startsWith('/members') ? ' active' : ''}`} onClick={() => onNavigate('/members')}>
            Members
          </button>
          <button type="button" className={`topbar-link${currentPath.startsWith('/gallery') ? ' active' : ''}`} onClick={() => onNavigate('/gallery')}>
            Gallery
          </button>
        </nav>
      </div>
    </header>
  )
}

export default TopNav