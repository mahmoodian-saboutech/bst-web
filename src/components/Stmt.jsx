export function Stmt({ kind, no, name, variant, children }) {
  return (
    <aside className={`stmt stmt-${variant}`}>
      <p className="stmt-head">
        <span className="stmt-kind">{kind}</span>
        {no != null ? <span className="stmt-no">{no}</span> : null}
        {name ? <span className="stmt-name">({name})</span> : null}
      </p>
      <div className="stmt-body">{children}</div>
    </aside>
  );
}
