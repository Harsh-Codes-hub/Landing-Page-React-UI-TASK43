import "./Main.css";

import Hero from "../Hero/Hero";
// import About from "../About/About";
import Container from "../../layout/Container/Container";
const Main = () => {
  return (
    <main className="main">
      <Container>
        <Hero />
        {/* <About /> */}
      </Container>
    </main>
  );
};

export default Main;
