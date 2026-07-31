import "./Hero.css";
import pfp1 from "../../assets/images/pfp1.webp";
import pfp2 from "../../assets/images/pfp2.webp";
import pfp3 from "../../assets/images/pfp3.webp";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>Unleash Your Inner Champion Today.<br />All in One Place.</h1>
        <p>
          Join the ultimate tennis experience - where passion meets performance,<br />
          and every swing brings you closer to victory
        </p>
        <div className="hero__cta">
          <button type="button">Start Your Own journey</button>
        </div>
      </div>
      <div className="hero__footer">
        <div className="hero__collaborators">
          <p>Train with real professionals. Get the real results.</p>
          <div className="profile-group">
            <img src={pfp1} alt="pfp1" />
            <img src={pfp2} alt="pfp2" />
            <img src={pfp3} alt="pfp3" />
          </div>
        </div>
        <ul className="hero__socials">
          <li>
            <a href="/" className="hero__icon-link">
              <i className="ri-instagram-line"></i><i className="ri-arrow-right-up-long-line"></i>
            </a>
            <a href="/">
              Instagram<i className="ri-arrow-right-up-long-line"></i>
            </a>
          </li>
          <li>
            <a href="/" className="hero__icon-link">
             <i className="ri-facebook-line"></i><i className="ri-arrow-right-up-long-line"></i>
            </a>
            <a href="/">
              Facebook<i className="ri-arrow-right-up-long-line"></i>
            </a>
          </li>
          <li>
            <a href="/">
            Tik Tok<i className="ri-arrow-right-up-long-line"></i>
            </a>
            <a href="/" className="hero__icon-link">
              <i className="ri-tiktok-line"></i><i className="ri-arrow-right-up-long-line"></i>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Hero;
