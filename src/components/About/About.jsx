import "./About.css";

import FacilityCard from "./FacilityCard";
import CoachCard from "./CoachCard";
import StatsCard from "./StatsCard";
import Stat from "./Stat";

const About = () => {
  return (
    <section className="about">
      <header className="about__header">
        <span className="about__tag">
          About Horizon
        </span>
        <h2 className="about__title">
          At Horizon, we don't just play tennis - we live it. Since 2021, our
          club has been a home for players of all levels, from eager beginners
          to seasoned pros.
        </h2>
      </header>
      <div className="about__cards">
        <FacilityCard />
        <CoachCard />
        <StatsCard />
      </div>

      <footer className="about__footer">
        <h1>A few more facts about us in numbers</h1>
        <div className="stats-holder">
          <Stat statNum={"12 000+"} headline={"Hours of play annually"}/>
          <Stat statNum={"89%"} headline={"Player Retention Rate"}/>
          <Stat statNum={"1,200+"} headline={"Active Members"}/>
          <Stat statNum={"125+"} headline={"Annual Tournaments"}/>
        </div>
      </footer>
    </section>
  );
};

export default About;
