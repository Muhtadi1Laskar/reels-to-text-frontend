export default function KeyTakeaway({ text }) {
  if (typeof text !== 'string' || !text.trim()) return null; // null / empty → render nothing
  console.log(text);
  return (
    <details className="takeaway" close>
      <summary>
        <span className="takeaway-icon" aria-hidden="true">✦</span>
        Key takeaway
        <span className="takeaway-chevron" aria-hidden="true" />
      </summary>
      <p>{text}</p>
    </details>
  );
}