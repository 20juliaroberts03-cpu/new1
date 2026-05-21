export default function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#111827',
        color: 'white',
        padding: '24px',
        fontFamily: 'Arial',
      }}
    >
      <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>
        Inspector Dashboard
      </h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
        }}
      >
        <div
          style={{
            background: '#1f2937',
            padding: '20px',
            borderRadius: '12px',
          }}
        >
          <h2>Total Revenue</h2>
          <p>$12,500</p>
        </div>

        <div
          style={{
            background: '#1f2937',
            padding: '20px',
            borderRadius: '12px',
          }}
        >
          <h2>Expenses</h2>
          <p>$4,200</p>
        </div>

        <div
          style={{
            background: '#1f2937',
            padding: '20px',
            borderRadius: '12px',
          }}
        >
          <h2>Profit Margin</h2>
          <p>66%</p>
        </div>
      </div>
    </div>
  );
}
