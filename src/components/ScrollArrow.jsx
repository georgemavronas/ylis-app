import "../styles/ScrollArrow.css";

function ScrollArrow({ to, label = "Μετάβαση στην επόμενη ενότητα" }) {
  return (
    <a href={to} className="scroll-arrow" aria-label={label}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </a>
  );
}

export default ScrollArrow;
