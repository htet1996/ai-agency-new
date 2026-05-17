"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body style={{ background: "#05091a", color: "#e2e8f0", fontFamily: "sans-serif" }}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", textAlign: "center" }}>
          <p style={{ fontSize: "3rem", marginBottom: "1rem" }}>⚠️</p>
          <h1 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Critical Error</h1>
          <p style={{ color: "#94a3b8", marginBottom: "2rem", fontSize: "0.875rem" }}>{error.message}</p>
          <button onClick={reset} style={{ background: "linear-gradient(135deg,#d4a843,#b8922e)", color: "#05091a", fontWeight: 600, padding: "0.75rem 1.5rem", borderRadius: "8px", border: "none", cursor: "pointer" }}>
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
