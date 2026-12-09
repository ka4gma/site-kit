import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "../../tokens/tokens.css";
import "./tokens/fan.css";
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

// Nível de atenção. Limites são regra do dashboard, mostrados na legenda.
const LIMITE_CRITICO = 200;
const LIMITE_ATENCAO = 100;
const NIVEIS = {
  critico: { rotulo: "Crítico", ordem: 0 },
  atencao: { rotulo: "Atenção", ordem: 1 },
  ok: { rotulo: "Em dia", ordem: 2 },
  "sem-medida": { rotulo: "Não medido", ordem: 3 },
};
const soltos = (a) => (a ? a.hex + a.rgb + a.px + a.fonte : null);
function nivel(p) {
  const t = soltos(p.auditoria);
  if (t === null) return "sem-medida";
  if (t >= LIMITE_CRITICO) return "critico";
  if (t >= LIMITE_ATENCAO || !p.designMd || !p.tema) return "atencao";
  return "ok";
}
const PROJETOS = data.projetos.map((p) => ({
  ...p,
  total: soltos(p.auditoria),
  nivel: nivel(p),
  feitos: Object.values(p.checklist || {}).filter(Boolean).length,
}));
// Situação do projeto: trabalho de cliente vem antes dos testes; entregue fecha a fila.
const STATUS = {
  construcao: { rotulo: "Em construção", ordem: 0 },
  teste: { rotulo: "Teste", ordem: 1 },
  entregue: { rotulo: "Entregue", ordem: 2 },
};
const ordemStatus = (p) => STATUS[p.status]?.ordem ?? 9;
const porAtencao = (a, b) => ordemStatus(a) - ordemStatus(b) || NIVEIS[a.nivel].ordem - NIVEIS[b.nivel].ordem || (b.total ?? -1) - (a.total ?? -1) || a.nome.localeCompare(b.nome);

function useRoute() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => { const f = () => setHash(location.hash); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  const [, view = "projetos", id] = hash.replace(/^#/, "").split("/");
  return { view, id };
}

const Vazio = ({ motivo }) => <span className="dash__empty" title={motivo}>—<span className="sr-only">{motivo}</span></span>;

function Nivel({ n }) {
  return <span className="lvl" data-lvl={n}>{NIVEIS[n].rotulo}</span>;
}

function Status({ s }) {
  if (!STATUS[s]) return <Vazio motivo="Situação não informada" />;
  return <span className="status" data-status={s}>{STATUS[s].rotulo}</span>;
}

const IconeExterno = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M5 2H2.5A.5.5 0 0 0 2 2.5v7a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V7M7 2h3v3M10 2 5.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
function LinkSite({ url, children = "Abrir site" }) {
  if (!url) return <Vazio motivo="Sem site publicado" />;
  return <a className="ext" href={url} target="_blank" rel="noreferrer">{children}<IconeExterno /><span className="sr-only"> (abre em nova aba)</span></a>;
}

function Previa({ p }) {
  const [largura, setLargura] = useState("desktop");
  if (!p.url) return <p className="dash__muted">Este projeto ainda não tem site publicado.</p>;
  return (
    <section className="preview" aria-labelledby="previa-titulo">
      <div className="preview__bar">
        <h2 id="previa-titulo">Site</h2>
        <div className="seg" role="group" aria-label="Largura da prévia">
          {[["desktop", "Desktop"], ["celular", "Celular"]].map(([v, r]) => (
            <button key={v} type="button" aria-pressed={largura === v} onClick={() => setLargura(v)}>{r}</button>
          ))}
        </div>
        <span className="preview__url">{p.url.replace(/^https:\/\//, "")}</span>
        <LinkSite url={p.url}>Abrir em nova aba</LinkSite>
      </div>
      <div className="preview__stage" data-largura={largura}>
        <iframe src={p.url} title={`Prévia do site ${p.nome}`} loading="lazy" />
      </div>
    </section>
  );
}

function Strip({ tema }) {
  if (!tema) return <Vazio motivo="Sem tema no kit" />;
  return (
    <span className="strip" data-theme={tema} aria-hidden="true">
      {PAIRS.map((v) => <span key={v} style={{ background: `var(${v})` }} />)}
    </span>
  );
}

function Lamina({ p, estatica, style, onFocus, onBlur, onMouseEnter, onMouseLeave }) {
  const Tag = estatica ? "div" : "a";
  return (
    <Tag className="blade" data-lvl={p.nivel} href={estatica ? undefined : `#/projeto/${p.id}`} style={style}
      onFocus={onFocus} onBlur={onBlur} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      {p.tema ? (
        <span className="blade__band" data-theme={p.tema} aria-hidden="true">
          {PAIRS.map((v) => <span key={v} style={{ background: `var(${v})` }} />)}
        </span>
      ) : (
        <span className="blade__band blade__band--none"><span>sem tema</span></span>
      )}
      <span className="blade__body">
        <span>
          <span className="blade__code">{p.total ?? "—"}</span>
          <span className="blade__code-label"> {p.total === null ? "não medido" : "valores soltos"}</span>
        </span>
        <span className="blade__name">{p.nome}</span>
        <Status s={p.status} />
        <Nivel n={p.nivel} />
      </span>
    </Tag>
  );
}

function Mix({ a }) {
  if (!a) return <Vazio motivo="Linter ainda não rodou neste projeto" />;
  const total = soltos(a);
  const partes = [a.hex, a.rgb, a.px, a.fonte];
  return (
    <span className="mix" title={`${a.hex} hex · ${a.rgb} rgb/hsl · ${a.px} px · ${a.fonte} fonte (medido em ${a.data})`}>
      <span className="mix__n">{total}</span>
      <span className="mix__bar" aria-hidden="true">{partes.map((n, i) => <span key={i} style={{ inlineSize: total ? `${(n / total) * 100}%` : 0 }} />)}</span>
    </span>
  );
}

const SetaOrdem = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 1.5l3 3M3 7.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const COLUNAS = [
  { id: "atencao", rotulo: "Atenção", cmp: porAtencao },
  { id: "status", rotulo: "Situação", cmp: (a, b) => ordemStatus(a) - ordemStatus(b) || a.nome.localeCompare(b.nome) },
  { id: "nome", rotulo: "Projeto", cmp: (a, b) => a.nome.localeCompare(b.nome) },
  { id: "total", rotulo: "Valores soltos", cmp: (a, b) => (b.total ?? -1) - (a.total ?? -1), num: true },
  { id: "checklist", rotulo: "Checklist", cmp: (a, b) => b.feitos - a.feitos, num: true },
  { id: "fase", rotulo: "Fase", cmp: (a, b) => (a.fase ?? 99) - (b.fase ?? 99) },
];

function Projetos() {
  const [ordem, setOrdem] = useState("atencao");
  const [ativo, setAtivo] = useState(null);
  const leque = useMemo(() => [...PROJETOS].sort(porAtencao), []);
  const linhas = useMemo(() => [...PROJETOS].sort(COLUNAS.find((c) => c.id === ordem).cmp), [ordem]);
  const contagem = Object.keys(NIVEIS).map((n) => [n, PROJETOS.filter((p) => p.nivel === n).length]).filter(([, c]) => c);
  const mid = (leque.length - 1) / 2;
  const hover = (id) => ({ onMouseEnter: () => setAtivo(id), onMouseLeave: () => setAtivo(null), onFocus: () => setAtivo(id), onBlur: () => setAtivo(null) });

  return (
    <>
      <header className="dash__intro">
        <h1>Projetos</h1>
        <ul className="tally" aria-label="Projetos por nível de atenção">
          {contagem.map(([n, c]) => <li key={n}><Nivel n={n} /> <span>{c}</span></li>)}
        </ul>
      </header>

      <ol className="fan" aria-label="Leque de projetos, do que pede mais atenção ao que pede menos">
        {leque.map((p, i) => (
          <li key={p.id} className="fan__item" data-active={ativo === p.id || undefined}>
            <Lamina p={p} style={{ "--i": i, "--mid": mid }} {...hover(p.id)} />
          </li>
        ))}
      </ol>

      <div className="triage">
        <table>
          <caption>Triagem · {PROJETOS.length} projetos, {THEMES.length} temas, checklist com {TOTAL} itens</caption>
          <thead>
            <tr>
              {COLUNAS.map((c) => (
                <th key={c.id} scope="col" className={c.num ? "num" : undefined} aria-sort={ordem === c.id ? (["nome", "fase", "status"].includes(c.id) ? "ascending" : "descending") : undefined}>
                  <button type="button" className="sort" onClick={() => setOrdem(c.id)}>{c.rotulo}<SetaOrdem /></button>
                </th>
              ))}
              <th scope="col">Conceito</th>
              <th scope="col">Tema</th>
              <th scope="col">Site</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((p) => (
              <tr key={p.id} data-active={ativo === p.id || undefined} {...hover(p.id)}>
                <td><Nivel n={p.nivel} /></td>
                <td><Status s={p.status} /></td>
                <th scope="row"><a href={`#/projeto/${p.id}`}>{p.nome}</a></th>
                <td className="num"><Mix a={p.auditoria} /></td>
                <td className="num">{p.feitos}/{TOTAL}</td>
                <td>{p.fase ?? <Vazio motivo="Fase não informada" />}</td>
                <td>{p.conceito ?? <Vazio motivo={p.designMd ? "Conceito a definir" : "Conceito a definir · sem DESIGN.md"} />}</td>
                <td><Strip tema={p.tema} /></td>
                <td><LinkSite url={p.url} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="legend">
          <span>Crítico: {LIMITE_CRITICO}+ valores soltos.</span>
          <span>Atenção: {LIMITE_ATENCAO}+, ou sem DESIGN.md, ou sem tema.</span>
          <span>Ordem: em construção, testes, entregues.</span>
          <span><i className="k1" />hex</span><span><i className="k2" />rgb/hsl</span><span><i className="k3" />px</span><span><i className="k4" />fonte</span>
        </p>
      </div>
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

const IconeCheck = ({ estado }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    {estado === "ok" ? <><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="m5 8.2 2 2 4-4.2" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></>
      : estado === "falha" ? <><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="m5.5 5.5 5 5m0-5-5 5" stroke="white" strokeWidth="1.6" strokeLinecap="round" /></>
      : <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />}
  </svg>
);
const ROTULO_ESTADO = { ok: "feito", falha: "reprovado", aberto: "em aberto" };

function Projeto({ id }) {
  const p = PROJETOS.find((x) => x.id === id);
  if (!p) return <p className="back">Projeto não encontrado. <a href="#/projetos">Voltar aos projetos</a></p>;
  const a = p.auditoria;
  return (
    <>
      <a className="back" href="#/projetos">← Projetos</a>
      <header className="detail__head">
        <Lamina p={p} estatica />
        <div className="detail__meta">
          <h1>{p.nome}</h1>
          <p className="dash__muted">
            <Status s={p.status} /> · <a href={`https://github.com/${p.repo}`}>{p.repo}</a> · {p.designMd ? "tem DESIGN.md" : "sem DESIGN.md"} · fase {p.fase ?? "não informada"} · checklist {p.feitos}/{TOTAL}
          </p>
        </div>
      </header>

      <Previa p={p} />

      <div className="dash__grid">
        <section className="panel">
          <h2>Valores soltos</h2>
          {a ? (
            <>
              <dl className="stats">
                <div><dt>Cores hex</dt><dd>{a.hex}</dd></div>
                <div><dt>rgb/hsl</dt><dd>{a.rgb}</dd></div>
                <div><dt>px</dt><dd>{a.px}</dd></div>
                <div><dt>Fontes</dt><dd>{a.fonte}</dd></div>
              </dl>
              <p className="dash__muted">Medido em {a.data}.</p>
            </>
          ) : <p className="dash__muted">Não medido. Rode o linter no código-fonte com <code>--json</code>.</p>}
        </section>

        <section className="panel">
          <h2>Checklist de entrega</h2>
          {CHECKLIST.map((g) => (
            <div key={g.grupo} className="check">
              <h3>{g.grupo}</h3>
              <ul>
                {g.itens.map((it) => {
                  const v = p.checklist?.[it];
                  const estado = v === true ? "ok" : v === false ? "falha" : "aberto";
                  return <li key={it} data-state={estado}><IconeCheck estado={estado} /><span>{it}<span className="sr-only"> ({ROTULO_ESTADO[estado]})</span></span></li>;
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
      <nav className="tabs" aria-label="Temas">
        {THEMES.map((t) => (
          <a key={t} href={`#/temas/${t}`} aria-current={t === atual ? "page" : undefined}><Strip tema={t} />{t}</a>
        ))}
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
        <div className="dash__nav-in">
          <span className="dash__brand">
            <span className="dash__brand-mark" aria-hidden="true">
              <span style={{ background: "var(--fan-crit)" }} /><span style={{ background: "var(--fan-warn-swatch)" }} /><span style={{ background: "var(--fan-ok)" }} />
            </span>
            Site Kit
          </span>
          <a href="#/projetos" aria-current={view !== "temas" ? "page" : undefined}>Projetos</a>
          <a href="#/temas" aria-current={view === "temas" ? "page" : undefined}>Temas</a>
        </div>
      </nav>
      <main className="dash__wrap">
        {view === "projeto" ? <Projeto id={id} /> : view === "temas" ? <Temas id={id} /> : <Projetos />}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
