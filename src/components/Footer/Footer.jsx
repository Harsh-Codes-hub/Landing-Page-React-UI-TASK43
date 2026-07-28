import "./Footer.css";

import Services from "../Services/Services";
import Container from "../../layout/Container/Container";
const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Services />
      </Container>
    </footer>
  );
};

export default Footer;
