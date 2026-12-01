
function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h1>AqariFlow</h1>
        <span>Real Estate Management</span>
      </header>

      <main className="dashboard">
        <h2>Welcome to AqariFlow 👋</h2>
        <p>
          Manage your real estate business in one place.
        </p>

        <section className="stats">
          <div className="stat-card">
            <h3>Total Leads</h3>
            <strong>0</strong>
          </div>

          <div className="stat-card">
            <h3>Properties</h3>
            <strong>0</strong>
          </div>

          <div className="stat-card">
            <h3>Follow-ups</h3>
            <strong>0</strong>
          </div>
        </section>

        <button className="primary-button">
          Add New Lead
        </button>
      </main>
    </div>
  );
}

export default App;

