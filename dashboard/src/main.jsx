import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../../tokens/tokens.css";
import "./dashboard.css";
import data from "../../data/projetos.json";
import checklistMd from "../../CHECKLIST.md?raw";
import { Button, ContactForm, FAQ } from "../../components/index.jsx";

// Temas descobertos automaticamente: todo arquivo novo em themes/ aparece aqui.
const themeFiles = import.meta.glob("../../themes/*.css", { eager: true });
const THEMES = Object.keys(themeFiles).map((p) => p.split("/").pop().replace(".css", ""));

const CHECKLIST = checklistMd.split("\n").reduce((acc, line) => {
  const h = /^## (.+)/.exec(line);
  const it = /^- \[ \] (.+)/.exec(line);
  if (h) acc.push({ grupo: h[1], itens: [] });
  else if (it && acc.length) acc[acc.length - 1].itens.push(it[1].replace(/`/g, ""));
  return acc;
}, []);
const TOTAL = CHECKLIST.reduce((n, g) => n + g.itens.length, 0);

const PAIRS = ["--color-bg", "--color-bg-subtle", "--color-primary", "--color-text", "--color-text-muted"];
const SEMANTIC = ["--color-bg", "--color-bg-subtle", "--color-surface", "--color-border-strong", "--color-text", "--color-text-muted", "--color-primary", "--color-primary-hover", "--color-text-on-primary"];
const MAX_AUDIT = Math.max(...data.projetos.map((p) => (p.auditoria ? p.auditoria.hex + p.auditoria.rgb + p.auditoria.px + p.auditoria.fonte : 0)));

function useRoute() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => { const f = () => setHash(location.hash); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  const [, view = "projetos", id] = hash.replace(/^#/, "").split("/");
  return { view, id };
}

function Strip({ tema }) {
  if (!tema) return <span className="dash__muted">sem tema</span>;
  return (
    <span className="strip" data-theme={tema} aria-hidden="true">
      {PAIRS.map((v) => <span key={v} style={{ background: `var(${v})` }} />)}
    </span>
  );
}

function Audit({ a }) {
  if (!a) return <span className="dash__muted">não medido</span>;
  const total = a.hex + a.rgb + a.px + a.fonte;
  return (
    <span className="audit" title={`${a.hex} hex · ${a.rgb} rgb/hsl · ${a.px} px · ${a.fonte} fonte (medido em ${a.data})`}>
      <span className="audit__bar"><span style={{ inlineSize: `${(total / MAX_AUDIT) * 100}%` }} /></span>
      <span className="audit__n">{total}</span>
    </span>
  );
}

function Projetos() {
  const ordenados = [...data.projetos].sort((a, b) => (a.nome > b.nome ? 1 : -1));
  return (
    <>
      <header className="dash__intro">
        <h1>Projetos</h1>
        <p className="dash__muted">{data.projetos.length} projetos · {THEMES.length} temas de cliente · checklist com {TOTAL} itens</p>
      </header>
      <table className="dash__table">
        <thead>
          <tr><th scope="col">Projeto</th><th scope="col">Conceito</th><th scope="col">Tema</th><th scope="col">Fase</th><th scope="col">Checklist</th><th scope="col">Valores soltos</th></tr>
        </thead>
        <tbody>
          {ordenados.map((p) => {
            const feitos = Object.values(p.checklist || {}).filter(Boolean).length;
            return (
              <tr key={p.id}>
                <th scope="row"><a href={`#/projeto/${p.id}`}>{p.nome}</a></th>
                <td>{p.conceito ?? <span className="dash__muted">a definir{p.designMd ? "" : " · sem DESIGN.md"}</span>}</td>
                <td><Strip tema={p.tema} /></td>
                <td>{p.fase ?? <span className="dash__muted">não informada</span>}</td>
                <td className="num">{feitos}/{TOTAL}</td>
                <td><Audit a={p.auditoria} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

function Especime({ tema }) {
  const [vals, setVals] = useState([]);
  useEffect(() => {
    const el = document.querySelector(".spec");
    if (!el) return;
    const cs = getComputedStyle(el);
    setVals(SEMANTIC.map((n) => [n, cs.getPropertyValue(n).trim()]));
  }, [tema]);
  const prims = [...document.styleSheets].flatMap((sh) => { try { return [...sh.cssRules]; } catch { return []; } })
    .filter((r) => r.selectorText === `[data-theme="${tema}"]`)
    .flatMap((r) => [...r.style].filter((p) => p.startsWith("--prim-") && !p.includes("font")).map((p) => [p, r.style.getPropertyValue(p).trim()]));

  return (
    <div className="spec kit" data-theme={tema}>
      <section className="spec__block">
        <h3 className="spec__label">Tipografia</h3>
        <p className="spec__display">Aa Cuidado que começa pela escuta</p>
        <p className="spec__body">Texto corrido no corpo do tema, para julgar ritmo, medida e entrelinha.</p>
      </section>
      {prims.length > 0 && (
        <section className="spec__block">
          <h3 className="spec__label">Primitivos do cliente</h3>
          <ul className="spec__swatches">
            {prims.map(([n, v]) => <li key={n}><span className="spec__chip" style={{ background: v }} /><code>{n.replace("--prim-", "")}</code><code>{v}</code></li>)}
          </ul>
        </section>
      )}
      <section className="spec__block">
        <h3 className="spec__label">Contrato semântico</h3>
        <ul className="spec__swatches">
          {vals.map(([n, v]) => <li key={n}><span className="spec__chip" style={{ background: `var(${n})` }} /><code>{n}</code><code>{v}</code></li>)}
        </ul>
      </section>
      <section className="spec__block">
        <h3 className="spec__label">Peças</h3>
        <div className="spec__row"><Button>Primário</Button><Button variant="secondary">Secundário</Button><Button variant="ghost">Ghost</Button><Button disabled>Desabilitado</Button></div>
        <div className="spec__cols">
          <ContactForm fields={[{ name: "email", label: "E-mail", type: "email", required: true, error: "Informe um e-mail válido." }]} onSubmit={(e) => e.preventDefault()} />
          <FAQ items={[{ q: "Pergunta de exemplo", a: "Resposta do cliente." }]} />
        </div>
      </section>
    </div>
  );
}

function Projeto({ id }) {
  const p = data.projetos.find((x) => x.id === id);
  if (!p) return <p>Projeto não encontrado. <a href="#/projetos">Voltar</a></p>;
  const a = p.auditoria;
  return (
    <>
      <p><a href="#/projetos">← Projetos</a></p>
      <header className="dash__intro">
        <h1>{p.nome}</h1>
        <p className="dash__muted">
          <a href={`https://github.com/${p.repo}`}>{p.repo}</a> · {p.designMd ? "tem DESIGN.md" : "sem DESIGN.md"} · fase {p.fase ?? "não informada"}
        </p>
      </header>

      <div className="dash__grid">
        <section className="dash__panel">
          <h2>Valores soltos</h2>
          {a ? (
            <dl className="dash__stats">
              <div><dt>Cores hex</dt><dd>{a.hex}</dd></div>
              <div><dt>rgb/hsl</dt><dd>{a.rgb}</dd></div>
              <div><dt>px</dt><dd>{a.px}</dd></div>
              <div><dt>Fontes</dt><dd>{a.fonte}</dd></div>
            </dl>
          ) : <p className="dash__muted">Não medido. Rode o linter no código-fonte.</p>}
          {a && <p className="dash__muted">Medido em {a.data}.</p>}
        </section>

        <section className="dash__panel">
          <h2>Checklist de entrega</h2>
          {CHECKLIST.map((g) => (
            <div key={g.grupo} className="check">
              <h3>{g.grupo}</h3>
              <ul>
                {g.itens.map((it) => {
                  const v = p.checklist?.[it];
                  return <li key={it} data-state={v === true ? "ok" : v === false ? "falha" : "aberto"}>{it}</li>;
                })}
              </ul>
            </div>
          ))}
        </section>
      </div>

      <h2 className="dash__section">Tema</h2>
      {p.tema ? <Especime tema={p.tema} /> : <p className="dash__muted">Este projeto ainda não tem tema no kit.</p>}
    </>
  );
}

function Temas({ id }) {
  const atual = id && THEMES.includes(id) ? id : THEMES[0];
  return (
    <>
      <header className="dash__intro"><h1>Temas</h1></header>
      <nav className="dash__tabs" aria-label="Temas">
        {THEMES.map((t) => <a key={t} href={`#/temas/${t}`} aria-current={t === atual ? "page" : undefined}>{t}</a>)}
      </nav>
      <Especime tema={atual} />
    </>
  );
}

function App() {
  const { view, id } = useRoute();
  return (
    <div className="dash">
      <nav className="dash__nav" aria-label="Seções">
        <span className="dash__brand">Site Kit</span>
        <a href="#/projetos" aria-current={view !== "temas" ? "page" : undefined}>Projetos</a>
        <a href="#/temas" aria-current={view === "temas" ? "page" : undefined}>Temas</a>
      </nav>
      <main>
        {view === "projeto" ? <Projeto id={id} /> : view === "temas" ? <Temas id={id} /> : <Projetos />}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
