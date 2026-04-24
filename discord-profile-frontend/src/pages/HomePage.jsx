import '../styles/HomePage.css'

function HomePage() {
  return (
    <main className="home-shell">
      <div className="home-content">
        <img
          src="/logo.png"
          alt="Tempest"
          className="home-logo"
          draggable="false"
        />
        <p className="home-quote">
          The Tempest doesn't break us — it names us.<br />
          Through every storm, we hold together, and we rise.
        </p>
      </div>
    </main>
  )
}

export default HomePage