export default function StatusBadge({ status }) {
    const map = {
      Created: "var(--primary)",
      Approved: "var(--warn)",
      Sent: "var(--primary)",
      Signed: "var(--success)",
      Locked: "#a78bfa",
      Revoked: "var(--danger)",
    };
  
    const color = map[status] || "var(--muted)";
  
    return (
      <span style={{
        display:"inline-flex",
        alignItems:"center",
        gap:8,
        padding:"4px 10px",
        borderRadius:999,
        border:"1px solid var(--border)",
        background:"rgba(0,0,0,.22)",
        fontSize:12,
        fontWeight:800
      }}>
        <span style={{
          width:10, height:10, borderRadius:"50%",
          background:color,
          boxShadow:`0 0 0 4px ${color}22`
        }} />
        {status}
      </span>
    );
  }
  