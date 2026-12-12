import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Κάθε πλοήγηση μέσω link ξεκινά από την κορυφή της σελίδας.
// Στο πίσω/μπροστά (POP) και στα #anchors αναλαμβάνει ο browser.
function ScrollToTop() {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  // Το key αλλάζει και όταν πατηθεί link προς την ίδια σελίδα.
  useLayoutEffect(() => {
    if (navigationType === "POP" || hash) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [key, hash, navigationType]);

  return null;
}

export default ScrollToTop;
