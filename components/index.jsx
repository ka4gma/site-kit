// Site Kit · peças de comportamento e acessibilidade.
// NÃO há seções prontas (hero, cards, CTA): a composição de cada site nasce da direção de arte do projeto.
// Estas peças só garantem o que se repete em todo site: estrutura, estados, teclado, foco e formulário.
import "./kit.css";

export function Container({ children, className = "" }) {
  return <div className={`container ${className}`}>{children}</div>;
}

export function Section({ children, subtle = false, id, className = "" }) {
  return (
    <section id={id} className={`section ${subtle ? "section--subtle" : ""} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** variant: primary | secondary | ghost. Passe href para virar link. */
export function Button({ variant = "primary", href, children, ...props }) {
  const cls = `btn btn--${variant}`;
  return href ? <a className={cls} href={href} {...props}>{children}</a>
              : <button className={cls} type="button" {...props}>{children}</button>;
}

export function Header({ logo = "Marca", links = [], cta }) {
  return (
    <header className="header">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Container className="header__inner">
        <a className="header__logo" href="/">{logo}</a>
        <nav className="header__nav" aria-label="Principal">
          <span className="header__nav header__links">
            {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </span>
          {cta && <Button href={cta.href}>{cta.label}</Button>}
        </nav>
      </Container>
    </header>
  );
}

/** fields: [{ name, label, type?, required?, error? }] */
export function ContactForm({ fields, submitLabel = "Enviar", onSubmit }) {
  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const errId = `${id}-err`;
        const Tag = f.type === "textarea" ? "textarea" : "input";
        return (
          <div className="field" key={f.name} data-invalid={!!f.error}>
            <label htmlFor={id}>{f.label}{f.required && " *"}</label>
            <Tag id={id} name={f.name} type={f.type === "textarea" ? undefined : f.type || "text"}
                 required={f.required} aria-invalid={!!f.error}
                 aria-describedby={f.error ? errId : undefined} rows={f.type === "textarea" ? 4 : undefined} />
            {f.error && <span className="field__error" id={errId}>{f.error}</span>}
          </div>
        );
      })}
      <div><Button type="submit">{submitLabel}</Button></div>
    </form>
  );
}

/** items: [{ q, a }] */
export function FAQ({ items }) {
  return (
    <div className="faq">
      {items.map((it) => (
        <details className="faq__item" key={it.q}>
          <summary>{it.q}</summary>
          <p className="faq__answer">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Footer({ brand = "Marca", links = [], note }) {
  return (
    <footer className="footer">
      <Container className="footer__inner">
        <span>© {new Date().getFullYear()} {brand}{note && ` · ${note}`}</span>
        <nav aria-label="Rodapé" style={{ display: "flex", gap: "var(--space-md)" }}>
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
      </Container>
    </footer>
  );
}
