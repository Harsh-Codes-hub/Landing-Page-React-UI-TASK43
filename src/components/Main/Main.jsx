import "./Main.css";

import Hero from "../Hero/Hero";
import Container from "../../layout/Container/Container";
const Main = () => {
  return (
    <main className="main">
      <Container>
        <Hero />
      </Container>
    </main>
  );
};

export default Main;
