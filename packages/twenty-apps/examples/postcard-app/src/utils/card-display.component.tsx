const STATUS_COLORS: Record<string, string> = {
  DRAFT: '#999',
  SENT: '#e88c30',
  DELIVERED: '#4caf50',
  RETURNED: '#e05252',
};

export const CardDisplay = ({
  name,
  content,
  status,
}: {
  name: string;
  content: string;
  status: string;
}) => {
  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px',
        }}
      >
        <span style={{ fontSize: '15px', fontWeight: 600, color: '#333' }}>
          {name || 'Untitled'}
        </span>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 600,
            padding: '2px 8px',
            borderRadius: '4px',
            color: '#fff',
            backgroundColor: STATUS_COLORS[status] ?? '#999',
          }}
        >
          {status}
        </span>
      </div>

      <p
        style={{
          fontSize: '14px',
          lineHeight: '1.6',
          color: '#555',
          margin: 0,
          whiteSpace: 'pre-line',
        }}
      >
        {content || 'No content yet...'}
      </p>
    </div>
  );
};
