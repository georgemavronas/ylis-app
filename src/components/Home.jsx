import Hero from "./Hero";
import Services from "./Services";
import WhyUs from "./WhyUs";

function Home() {
  return (
    <>
      <Hero />
      <Services variant="home" />
      <WhyUs variant="home" />
    </>
  );
}

export default Home;
