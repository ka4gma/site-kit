import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../../tokens/tokens.css";
import "./specimen.css";
import "../../themes/cr-psicologia.css";
import "../../themes/nutri-juliano.css";
import "../../themes/lumina-curae.css";
import "../../themes/amanda-figueiredo.css";
import "../../themes/diniz-leite.css";
import { Button, ContactForm, FAQ } from "../../components/index.jsx";

// Mostruário do kit: tokens e peças de cada tema, lidos ao vivo do CSS.
// Não é um site: a composição de cada site nasce da direção de arte do projeto.
const THEMES = [
  ["cr-psicologia", "CR Psicologia", "Renda de Bilro"],
  ["nutri-juliano", "Nutri Juliano", "Editorial de Precisão"],
  ["lumina-curae", "Lumina Curae", "Sol (visto no hero; sem DESIGN.md)"],
  ["amanda-figueiredo", "Amanda Figueiredo", "Conceito a definir (sem DESIGN.md)"],
  ["diniz-leite", "Diniz Leite", "Conceito a definir (sem DESIGN.md)"],
  ["base", "Base do kit", "Neutro, só para teste"],
];
const COLORS = ["--color-bg", "--color-bg-subtle", "--color-surface", "--color-border-strong", "--color-text", "--color-text-muted", "--color-primary", "--color-primary-hover", "--color-text-on-primary"];

function useTokens(theme) {
  const [vals, setVals] = useState({});
  useEffect(() => {
    const cs = getComputedStyle(document.body);
    const read = (n) => cs.getPropertyValue(n).trim();
    setVals({
      colors: COLORS.map((n) => [n, read(n)]),
      prims: [...document.styleSheets].flatMap((sh) => { try { return [...sh.cssRules]; } catch { return []; } })
        .filter((r) => r.selectorText === `[data-theme="${theme}"]`)
        .flatMap((r) => [...r.style].filter((p) => p.startsWith("--prim-") && !p.includes("font")).map((p) => [p, r.style.getPropertyValue(p).trim()])),
      display: read("--font-display").split(",")[0].replaceAll('"', ""),
      body: read("--font-body").split(",")[0].replaceAll('"', ""),
    });
  }, [theme]);
  return vals;
}

function App() {
  const [theme, setTheme] = useState(new URLSearchParams(location.search).get("tema") || "cr-psicologia");
  document.body.dataset.theme = theme;
  const t = useTokens(theme);
  const meta = THEMES.find(([id]) => id === theme);

  return (
    <div className="spec">
      <nav className="spec__themes" aria-label="Temas">
        {THEMES.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={id === theme} onClick={() => setTheme(id)}>{label}</button>
        ))}
      </nav>

      <header className="spec__head">
        <p className="spec__label">Conceito</p>
        <h1 className="spec__concept">{meta?.[2]}</h1>
        <p className="spec__fonts">{t.display} · {t.body}</p>
      </header>

      <section className="spec__block">
        <h2 className="spec__label">Primitivos do cliente</h2>
        <ul className="spec__swatches">
          {(t.prims || []).map(([n, v]) => (
            <li key={n}><span className="spec__chip" style={{ background: v }} /><code>{n.replace("--prim-", "")}</code><code>{v}</code></li>
          ))}
        </ul>
      </section>

      <section className="spec__block">
        <h2 className="spec__label">Contrato semântico (igual em todo projeto)</h2>
        <ul className="spec__swatches">
          {(t.colors || []).map(([n, v]) => (
            <li key={n}><span className="spec__chip" style={{ background: `var(${n})` }} /><code>{n}</code><code>{v}</code></li>
          ))}
        </ul>
      </section>

      <section className="spec__block">
        <h2 className="spec__label">Tipografia</h2>
        <p className="spec__display">Aa Cuidado que começa pela escuta</p>
        <p className="spec__h2">Título de seção em display</p>
        <p className="spec__body">Texto corrido no corpo do tema. Serve para julgar ritmo, medida e entrelinha antes de compor qualquer página.</p>
      </section>

      <section className="spec__block">
        <h2 className="spec__label">Botões e estados</h2>
        <div className="spec__row">
          <Button>Primário</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Desabilitado</Button>
        </div>
      </section>

      <section className="spec__block spec__cols">
        <div>
          <h2 className="spec__label">Formulário com erro</h2>
          <ContactForm fields={[{ name: "nome", label: "Nome", required: true }, { name: "email", label: "E-mail", type: "email", required: true, error: "Informe um e-mail válido." }]} onSubmit={(e) => e.preventDefault()} />
        </div>
        <div>
          <h2 className="spec__label">FAQ</h2>
          <FAQ items={[{ q: "Pergunta de exemplo", a: "Resposta do cliente." }, { q: "Outra pergunta", a: "Resposta do cliente." }]} />
        </div>
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
