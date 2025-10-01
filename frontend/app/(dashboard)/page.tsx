export default function Page() {
  return (
    <div style={{ maxWidth: 1100 }}>
      <h1 style={{ fontSize: 22, fontWeight: 700 }}>Dashboard</h1>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 12,
          marginTop: 18,
        }}
      >
        <a
          href="/users/invite"
          style={{
            padding: 12,
            border: '1px solid #eee',
            borderRadius: 8,
            display: 'block',
          }}
        >
          User Invite
        </a>
        <a
          href="/team"
          style={{
            padding: 12,
            border: '1px solid #eee',
            borderRadius: 8,
            display: 'block',
          }}
        >
          Team
        </a>
        <a
          href="/leads"
          style={{
            padding: 12,
            border: '1px solid #eee',
            borderRadius: 8,
            display: 'block',
          }}
        >
          Leads
        </a>
        <a
          href="/knowledge/upload"
          style={{
            padding: 12,
            border: '1px solid #eee',
            borderRadius: 8,
            display: 'block',
          }}
        >
          Knowledge Upload
        </a>
      </div>
    </div>
  );
}