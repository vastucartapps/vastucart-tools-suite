interface Row { label: string; value: string; yes?: boolean }

/** "What we checked": the rule, the facts of this chart beside it, and what the answer does and does not mean. */
export function ResultExplain({ title, rows, heading, paragraphs }: { title: string; rows: Row[]; heading: string; paragraphs: string[] }) {
  return (
    <section className="b1-band"><div className="b1-in">
      <div className="b1-sec-head"><span className="ln" /><h2>{title}</h2><span className="ln r" /></div>
      <div className="b1-2col">
        <article className="b1-lux">
          <dl className="b1-facts">
            {rows.map((r) => (
              <div key={r.label} className={r.yes ? 'is-yes' : undefined}><dt>{r.label}</dt><dd>{r.value}</dd></div>
            ))}
          </dl>
        </article>
        <article className="b1-lux b1-lux--warm">
          <h3 className="b1-lux-title">{heading}</h3>
          {paragraphs.map((p) => <p key={p} className="b1-lux-text" style={{ marginTop: 10 }}>{p}</p>)}
        </article>
      </div>
    </div></section>
  );
}
