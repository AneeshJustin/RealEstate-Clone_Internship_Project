export default function GlassSurface({ children, className = "", as: Tag = "div", ...props }) {
  const Component = Tag;

  return (
    <Component className={`glass-animated ${className}`.trim()} {...props}>
      <span className="glass-animated__sheen" aria-hidden />
      <span className="glass-animated__edge" aria-hidden />
      <div className="glass-animated__content">{children}</div>
    </Component>
  );
}
