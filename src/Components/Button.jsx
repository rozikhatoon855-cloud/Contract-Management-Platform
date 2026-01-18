export default function Button({ variant="default", ...props }) {
    const bg =
      variant === "primary" ? "rgba(96,165,250,.18)" :
      variant === "success" ? "rgba(34,197,94,.18)" :
      variant === "danger" ? "rgba(239,68,68,.18)" :
      "rgba(255,255,255,.06)";
  
    const border =
      variant === "primary" ? "rgba(96,165,250,.35)" :
      variant === "success" ? "rgba(34,197,94,.35)" :
      variant === "danger" ? "rgba(239,68,68,.35)" :
      "rgba(255,255,255,.12)";
  
    return (
      <button
        {...props}
        style={{
          padding:"10px 12px",
          borderRadius:12,
          border:`1px solid ${border}`,
          background:bg,
          color:"var(--text)",
          cursor: props.disabled ? "not-allowed" : "pointer",
          opacity: props.disabled ? 0.5 : 1,
          fontWeight:700
        }}
      />
    );
  }
  