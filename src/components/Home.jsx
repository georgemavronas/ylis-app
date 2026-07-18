import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "./Hero";
import Services from "./Services";
import WhyUs from "./WhyUs";

function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  }, [hash]);

  return (
    <>
      <Hero />
      <Services />
      <WhyUs />
    </>
  );
}

export default Home;
