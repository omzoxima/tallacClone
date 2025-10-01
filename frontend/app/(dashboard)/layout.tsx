import '../globals.css';

export const metadata = { 
  title: 'Tallac Dashboard' 
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header
          style={{
            padding: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #eee',
          }}
        >
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div
              style={{
                width: 40,
                height: 40,
                background: '#4f46e5',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 6,
              }}
            >
              T
            </div>
            <div>
              <div style={{ fontWeight: 600 }}>Tallac Inc.</div>
              <div style={{ fontSize: 12, color: '#666' }}>Sales Portal</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div>Role: Corporate Admin</div>
            <button id="themeToggle">Dark/Light</button>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                background: '#ddd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              OP
            </div>
          </div>
        </header>
        <main style={{ padding: 20 }}>{children}</main>
      </body>
    </html>
  );
}