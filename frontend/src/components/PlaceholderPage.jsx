function PlaceholderPage({ title, description }) {
  return (
    <div className="main-wrapper">
      <header className="top-banner">
        <div className="banner-title-area">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="card placeholder-card">
          <h3>Section not implemented yet</h3>
          <p>
            The route is in place so the navigation is stable. The next step is defining the data
            model and actions for this workspace.
          </p>
        </div>
      </main>
    </div>
  )
}

export default PlaceholderPage
