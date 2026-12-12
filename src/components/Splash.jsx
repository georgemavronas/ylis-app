import { useEffect, useState } from "react";
import "../styles/Splash.css";

function Splash() {
  // Αν το έχει ήδη δει σε αυτό το tab, δεν το ξαναδείχνουμε
  const [show, setShow] = useState(!sessionStorage.getItem("splashSeen"));

  useEffect(() => {
    sessionStorage.setItem("splashSeen", "true");

    // Μετά από 2.8 δευτερόλεπτα το αφαιρούμε από τη σελίδα
    const timer = setTimeout(() => setShow(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="splash">
      <img
        src={`${import.meta.env.BASE_URL}ylis_main_logo.svg`}
        alt="YLIS"
        className="splash-logo"
      />
    </div>
  );
}

export default Splash;
