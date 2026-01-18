export default function Card({ title, children, right }) {
    return (
      <div style={{
        background:"rgba(255,255,255,.04)",
        border:"1px solid var(--border)",
        borderRadius:16,
        padding:16
      }}>
        {(title || right) && (
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10}}>
            <h2 style={{margin:0, fontSize:18}}>{title}</h2>
            {right}
          </div>
        )}
        {children}
      </div>
    );
  }
  