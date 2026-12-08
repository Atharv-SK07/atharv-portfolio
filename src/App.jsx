import { Terminal } from 'lucide-react';

function App() {
  return (
    <main className="container" style={{ paddingBlock: '5rem' }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--accent-lavender)',
          fontSize: '0.875rem',
          marginBottom: '1rem',
        }}
      >
        <Terminal size={16} aria-hidden="true" />
        <span>Workspace Initialized</span>
      </div>
      <h1 style={{ fontSize: '2rem', fontWeight: 600, marginBottom: '0.5rem' }}>
        Atharv Portfolio
      </h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '48ch' }}>
        React + Vite project structure, global styles, and Lucide icons are ready.
      </p>
    </main>
  );
}

export default App;
