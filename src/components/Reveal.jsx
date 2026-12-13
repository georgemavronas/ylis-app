import { useEffect, useRef, useState } from "react";

// Fade-in / slide-up otan to element mpainei sto viewport kata to scroll.
function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`reveal${visible ? " reveal--visible" : ""}${className ? ` ${className}` : ""}`} ref={ref}>
      {children}
    </div>
  );
}

export default Reveal;
