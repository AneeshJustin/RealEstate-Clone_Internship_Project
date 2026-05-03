export function Button({ children, variant = "primary", className = "", ...props }) {
  return (
    <button className={`btn ${variant === "ghost" ? "btn-ghost" : "btn-primary"} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function SectionTitle({ kicker, title, children }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">{kicker}</span>
      <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-(--text) md:text-6xl" dangerouslySetInnerHTML={{ __html: title }} />
      <div className="mx-auto my-6 h-px w-72 bg-linear-to-r from-transparent via-gold/60 to-transparent" />
      {children && <p className="text-(--muted)">{children}</p>}
    </div>
  );
}
