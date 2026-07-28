import "./Header.css";

import Container from "../../layout/Container/Container";
import Navbar from "../Navbar/Navbar";

const Header = () => {
  return (
    <header className="header">
      <Container>
        <Navbar />
      </Container>
    </header>
  );
};

export default Header;
