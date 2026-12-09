// Site Kit · componentes âncora. Estilo vem de kit.css (só tokens).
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

export function Hero({ eyebrow, title, text, primary, secondary, image }) {
  return (
    <section className="hero section">
      <Container className="hero__grid">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="hero__title">{title}</h1>
          {text && <p className="lead">{text}</p>}
          <div className="hero__actions">
            {primary && <Button href={primary.href}>{primary.label}</Button>}
            {secondary && <Button variant="secondary" href={secondary.href}>{secondary.label}</Button>}
          </div>
        </div>
        {image && <div className="hero__media"><img src={image.src} alt={image.alt} /></div>}
      </Container>
    </section>
  );
}

export function Card({ title, text, image, elevated = false, children }) {
  return (
    <article className={`card ${elevated ? "card--elevated" : ""}`}>
      {image && <img className="card__media" src={image.src} alt={image.alt} />}
      {title && <h3 className="card__title">{title}</h3>}
      {text && <p className="card__text">{text}</p>}
      {children}
    </article>
  );
}

export function Grid({ children }) {
  return <div className="grid">{children}</div>;
}

export function Split({ eyebrow, title, text, image, reverse = false, children }) {
  return (
    <div className={`split ${reverse ? "split--reverse" : ""}`}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
      <div className="split__media"><img src={image.src} alt={image.alt} /></div>
    </div>
  );
}

export function Testimonial({ quote, author, role }) {
  return (
    <figure className="testimonial card">
      <blockquote className="testimonial__quote">“{quote}”</blockquote>
      <figcaption className="testimonial__author">{author}{role && ` · ${role}`}</figcaption>
    </figure>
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

export function CTA({ title, text, action }) {
  return (
    <div className="cta">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {action && <Button href={action.href}>{action.label}</Button>}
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
