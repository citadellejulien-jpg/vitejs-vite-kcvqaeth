import { useState } from "react";
import Generator from "./Generator";

const PASSWORD = "guadeloupe2025";

export default function App() {
  const [auth, setAuth] = useState(false);
  const [pwd, setPwd] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const login = () => {
    if (pwd === PASSWORD) {
      setAuth(true);
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setTimeout(() => setError(false), 2000);
    }
  };

  if (auth) return <Generator />;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a1a 0%, #0d1b2a 50%, #0a1628 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Segoe UI', sans-serif",
      padding: 20
    }}>
      <div style={{ position: "fixed", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: -100, left: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: 420, animation: shake ? "shake 0.4s ease" : "fadeIn 0.6s ease" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: 36, marginBottom: 16,
            boxShadow: "0 0 40px rgba(59,130,246,0.3)"
          }}>🌴</div>
          <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 800, margin: "0 0 6px" }}>SiteGen IA</h1>
          <p style={{ color: "#4a7fa5", fontSize: 14, margin: 0 }}>Générateur de sites web • Guadeloupe</p>
        </div>

        <div style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20, padding: 36,
          backdropFilter: "blur(10px)"
        }}>
          <h2 style={{ color: "#e0e8ff", fontSize: 18, fontWeight: 700, marginBottom: 6, textAlign: "center" }}>Accès privé</h2>
          <p style={{ color: "#4a7fa5", fontSize: 13, textAlign: "center", marginBottom: 28 }}>Entrez votre mot de passe pour accéder à l'outil</p>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 12, color: "#6ba3d6", fontWeight: 600, marginBottom: 8 }}>MOT DE PASSE</label>
            <input
              type="password"
              value={pwd}
              onChange={e => setPwd(e.target.value)}
              onKeyDown={e => e.key === "Enter" && login()}
              placeholder="••••••••••••"
              style={{
                width: "100%", padding: "14px 16px",
                background: error ? "rgba(239,68,68,0.08)" : "rgba(255,255,255,0.05)",
                border: error ? "1px solid rgba(239,68,68,0.4)" : "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10, color: "#e0e8ff", fontSize: 15,
                outline: "none", boxSizing: "border-box", transition: "all 0.2s"
              }}
            />
            {error && <p style={{ color: "#f87171", fontSize: 12, marginTop: 8, textAlign: "center" }}>❌ Mot de passe incorrect</p>}
          </div>

          <button onClick={login} style={{
            width: "100%", padding: "14px",
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            border: "none", borderRadius: 10, color: "#fff",
            fontSize: 15, fontWeight: 700, cursor: "pointer",
            boxShadow: "0 4px 20px rgba(59,130,246,0.3)"
          }}>🔓 Accéder à l'outil</button>
        </div>

        <p style={{ textAlign: "center", color: "#2a4a60", fontSize: 12, marginTop: 24 }}>✨ Propulsé par Claude AI • Usage personnel uniquement</p>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shake { 0%,100% { transform: translateX(0); } 20%,60% { transform: translateX(-8px); } 40%,80% { transform: translateX(8px); } }
      `}</style>
    </div>
  );
}
