import { useState } from "react";

const STEPS = ["Infos client", "Personnalisation", "Génération", "Résultat"];

const SECTEURS = [
  { id: "coiffeur", label: "💇 Coiffeur / Esthétique" },
  { id: "artisan", label: "🔧 Artisan BTP" },
  { id: "traiteur", label: "🍽️ Traiteur / Restauration" },
  { id: "mariage", label: "💍 Prestataire Mariage" },
  { id: "commerce", label: "🛍️ Commerce de proximité" },
  { id: "medecin", label: "🏥 Professionnel de santé" },
];

const COULEURS = [
  { id: "bleu", label: "Bleu professionnel", hex: "#1A73E8" },
  { id: "vert", label: "Vert naturel", hex: "#2E7D32" },
  { id: "rouge", label: "Rouge dynamique", hex: "#C62828" },
  { id: "violet", label: "Violet élégant", hex: "#6A1B9A" },
  { id: "orange", label: "Orange chaleureux", hex: "#E65100" },
  { id: "noir", label: "Noir luxe", hex: "#212121" },
];

export default function Generator() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    nom: "", secteur: "", ville: "", telephone: "", email: "",
    description: "", services: "", couleur: "bleu", slogan: ""
  });
  const [loading, setLoading] = useState(false);
  const [generatedHTML, setGeneratedHTML] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const generateSite = async () => {
    setLoading(true);
    setError("");
    const secteurLabel = SECTEURS.find(s => s.id === form.secteur)?.label || form.secteur;
    const couleurHex = COULEURS.find(c => c.id === form.couleur)?.hex || "#1A73E8";
    const couleurLabel = COULEURS.find(c => c.id === form.couleur)?.label || "bleu";

    const prompt = `Tu es un expert en création de sites web professionnels en Guadeloupe. Génère un site web HTML/CSS/JS complet et professionnel pour ce client :

INFOS CLIENT :
- Nom de l'entreprise : ${form.nom}
- Secteur : ${secteurLabel}
- Ville : ${form.ville}, Guadeloupe
- Téléphone : ${form.telephone}
- Email : ${form.email}
- Description : ${form.description}
- Services proposés : ${form.services}
- Slogan : ${form.slogan || "À votre service en Guadeloupe"}
- Couleur principale : ${couleurLabel} (${couleurHex})

INSTRUCTIONS STRICTES :
1. Génère UNIQUEMENT du code HTML complet (de <!DOCTYPE html> à </html>), sans explication ni markdown.
2. Le site doit avoir ces sections : Header avec nav, Hero accrocheur, Services, À propos, Contact avec le tel et email, Footer.
3. Design moderne, professionnel, responsive (mobile-first).
4. Utilise Google Fonts (import dans le <head>).
5. Couleur principale : ${couleurHex}. Crée une palette harmonieuse autour de cette couleur.
6. Inclus des animations CSS subtiles (fade-in, hover effects).
7. Le site doit être prêt à livrer au client immédiatement.
8. Adapte le vocabulaire, les icônes (emoji ou unicode) et le ton au secteur ${secteurLabel}.
9. Mets de vraies informations du client partout (nom, tel, email, ville).
10. Footer avec mention "Site créé par [ton agence] - Guadeloupe".
Réponds UNIQUEMENT avec le code HTML, rien d'autre.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 8000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const clean = text.replace(/```html|```/g, "").trim();
      setGeneratedHTML(clean);
      setStep(3);
    } catch (e) {
      setError("Erreur lors de la génération. Réessaie.");
    }
    setLoading(false);
  };

  const downloadSite = () => {
    const blob = new Blob([generatedHTML], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `site-${form.nom.toLowerCase().replace(/\s+/g, "-")}.html`;
    a.click();
  };

  const copyCode = () => {
    navigator.clipboard.writeText(generatedHTML);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setStep(0);
    setGeneratedHTML("");
    setForm({ nom: "", secteur: "", ville: "", telephone: "", email: "", description: "", services: "", couleur: "bleu", slogan: "" });
  };  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a1a 0%, #0d1b2a 50%, #0a1628 100%)",
      fontFamily: "'Segoe UI', sans-serif",
      color: "#e0e8ff"
    }}>
      <div style={{
        background: "rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(99,179,255,0.15)",
        padding: "18px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 12,
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20
          }}>🌴</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18, color: "#fff" }}>SiteGen IA</div>
            <div style={{ fontSize: 11, color: "#6ba3d6" }}>Générateur de sites web • Guadeloupe</div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: "#4a7fa5", background: "rgba(59,130,246,0.1)", padding: "6px 14px", borderRadius: 20, border: "1px solid rgba(59,130,246,0.2)" }}>
          ✨ Propulsé par Claude AI
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 20px" }}>
        {step < 3 && (
          <div style={{ display: "flex", justifyContent: "center", gap: 0, marginBottom: 40 }}>
            {STEPS.slice(0, 3).map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: i <= step ? "linear-gradient(135deg, #3b82f6, #8b5cf6)" : "rgba(255,255,255,0.05)",
                    border: i === step ? "2px solid #60a5fa" : "2px solid rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14, fontWeight: 700,
                    color: i <= step ? "#fff" : "#4a7fa5"
                  }}>{i < step ? "✓" : i + 1}</div>
                  <span style={{ fontSize: 11, color: i === step ? "#60a5fa" : "#3a5f7a", whiteSpace: "nowrap" }}>{s}</span>
                </div>
                {i < 2 && <div style={{ width: 60, height: 2, background: i < step ? "#3b82f6" : "rgba(255,255,255,0.08)", margin: "0 8px", marginBottom: 22 }} />}
              </div>
            ))}
          </div>
        )}

        {step === 0 && (
          <div>
            <h2 style={{ textAlign: "center", fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 8 }}>Informations du client</h2>
            <p style={{ textAlign: "center", color: "#4a7fa5", marginBottom: 32, fontSize: 14 }}>Renseigne les détails de ton client pour que l'IA génère le site parfait</p>
            <div style={{ display: "grid", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Field label="Nom de l'entreprise *" value={form.nom} onChange={v => update("nom", v)} placeholder="Ex: Coiffure Tropicale" />
                <Field label="Ville *" value={form.ville} onChange={v => update("ville", v)} placeholder="Ex: Pointe-à-Pitre" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Field label="Téléphone" value={form.telephone} onChange={v => update("telephone", v)} placeholder="0590 XX XX XX" />
                <Field label="Email" value={form.email} onChange={v => update("email", v)} placeholder="contact@exemple.com" />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, color: "#6ba3d6", marginBottom: 8, fontWeight: 600 }}>Secteur d'activité *</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                  {SECTEURS.map(s => (
                    <div key={s.id} onClick={() => update("secteur", s.id)} style={{
                      padding: "12px 14px", borderRadius: 10, cursor: "pointer",
                      background: form.secteur === s.id ? "rgba(59,130,246,0.2)" : "rgba(255,255,255,0.04)",
                      border: form.secteur === s.id ? "1px solid #3b82f6" : "1px solid rgba(255,255,255,0.08)",
                      fontSize: 13, color: form.secteur === s.id ? "#93c5fd" : "#6ba3d6",
                      transition: "all 0.2s", textAlign: "center"
                    }}>{s.label}</div>
                  ))}
                </div>
              </div>
              <Field label="Description courte de l'activité *" value={form.description} onChange={v => update("description", v)} placeholder="Ex: Salon de coiffure afro et européen avec 10 ans d'expérience..." multiline />
              <Field label="Services proposés *" value={form.services} onChange={v => update("services", v)} placeholder="Ex: Coupes femmes, coupes hommes, colorations, soins, extensions..." multiline />
              <Field label="Slogan (optionnel)" value={form.slogan} onChange={v => update("slogan", v)} placeholder="Ex: Votre beauté, notre passion" />
            </div>
            <button onClick={() => setStep(1)}
              disabled={!form.nom || !form.secteur || !form.description || !form.services}
              style={{
                width: "100%", marginTop: 28, padding: "16px",
                background: (!form.nom || !form.secteur || !form.description || !form.services) ? "rgba(59,130,246,0.2)" : "linear-gradient(135deg, #3b82f6, #8b5cf6)",
                border: "none", borderRadius: 12, color: "#fff",
                fontSize: 16, fontWeight: 700, cursor: "pointer"
              }}>Étape suivante →</button>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 style={{ textAlign: "center", fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 8 }}>Personnalisation du design</h2>
            <p style={{ textAlign: "center", color: "#4a7fa5", marginBottom: 32, fontSize: 14 }}>Choisis la couleur principale du site</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 28 }}>
              {COULEURS.map(c => (
                <div key={c.id} onClick={() => update("couleur", c.id)} style={{
                  padding: "16px", borderRadius: 12, cursor: "pointer",
                  background: form.couleur === c.id ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)",
                  border: form.couleur === c.id ? `2px solid ${c.hex}` : "2px solid rgba(255,255,255,0.06)",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 10
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: c.hex, boxShadow: form.couleur === c.id ? `0 0 20px ${c.hex}60` : "none" }} />
                  <span style={{ fontSize: 12, color: form.couleur === c.id ? "#e0e8ff" : "#4a7fa5", fontWeight: 600, textAlign: "center" }}>{c.label}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 20, marginBottom: 24 }}>
              <div style={{ fontSize: 12, color: "#4a7fa5", marginBottom: 12, fontWeight: 600 }}>📋 RÉCAPITULATIF</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 13 }}>
                {[["Entreprise", form.nom], ["Secteur", SECTEURS.find(s => s.id === form.secteur)?.label], ["Ville", form.ville + ", Guadeloupe"], ["Couleur", COULEURS.find(c => c.id === form.couleur)?.label]].map(([k, v]) => (
                  <div key={k}><span style={{ color: "#4a7fa5" }}>{k} : </span><span style={{ color: "#93c5fd", fontWeight: 600 }}>{v}</span></div>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <button onClick={() => setStep(0)} style={{ padding: "14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#6ba3d6", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>← Retour</button>
              <button onClick={() => { setStep(2); generateSite(); }} style={{ padding: "14px", background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>🚀 Générer le site</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: 64, marginBottom: 24 }}>⚡</div>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 12 }}>L'IA crée ton site...</h2>
            <p style={{ color: "#4a7fa5", fontSize: 15, marginBottom: 32 }}>Claude génère un site web complet pour <strong style={{ color: "#60a5fa" }}>{form.nom}</strong></p>
            {error && <p style={{ color: "#f87171", marginTop: 24 }}>{error}</p>}
          </div>
        )}

        {step === 3 && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
              <h2 style={{ fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 8 }}>Site généré avec succès !</h2>
              <p style={{ color: "#4a7fa5", fontSize: 14 }}>Le site de <strong style={{ color: "#60a5fa" }}>{form.nom}</strong> est prêt à être livré</p>
            </div>
            <div style={{ marginBottom: 20, borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ background: "rgba(255,255,255,0.05)", padding: "10px 16px", display: "flex", gap: 8, alignItems: "center" }}>
                {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
                <div style={{ flex: 1, background: "rgba(255,255,255,0.05)", borderRadius: 6, padding: "4px 12px", fontSize: 12, color: "#4a7fa5" }}>
                  site-{form.nom.toLowerCase().replace(/\s+/g, "-")}.html
                </div>
              </div>
              <iframe srcDoc={generatedHTML} style={{ width: "100%", height: 480, border: "none", display: "block" }} title="Aperçu du site" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
              <button onClick={downloadSite} style={{ padding: "14px 10px", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", border: "none", borderRadius: 12, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>⬇️ Télécharger</button>
              <button onClick={copyCode} style={{ padding: "14px 10px", background: copied ? "linear-gradient(135deg, #22c55e, #16a34a)" : "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{copied ? "✅ Copié !" : "📋 Copier le code"}</button>
              <button onClick={reset} style={{ padding: "14px 10px", background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 12, color: "#c4b5fd", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>🔄 Nouveau site</button>
            </div>
            <div style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 10, padding: "14px 18px", fontSize: 13, color: "#86efac" }}>
              💡 <strong>Conseil :</strong> Télécharge le fichier HTML et intègre-le dans WordPress via un thème enfant, ou livre-le directement sur l'hébergement Hostinger de ton client.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, multiline }) {
  const style = {
    width: "100%", padding: "12px 14px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 10, color: "#e0e8ff", fontSize: 14,
    outline: "none", fontFamily: "inherit", boxSizing: "border-box",
    resize: "vertical"
  };
  return (
    <div>
      <label style={{ display: "block", fontSize: 13, color: "#6ba3d6", marginBottom: 8, fontWeight: 600 }}>{label}</label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3} style={style} />
        : <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={style} />
      }
    </div>
  );
}

