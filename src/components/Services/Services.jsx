import "./Services.css";

import TrainingCard from "./TrainingCard";
import CourtAccessCard from "./CourtAccessCard";

const Services = () => {
  return (
  <section className="services">
    <div className="service__content">
      <span className="service__tag">
        Services
      </span>
      <h2 className="service__title">
        Explore our full range of coaching, training, and tennis experiences. From first serve to match point - we've got the right program for you.
      </h2>
      <div className="service__cta">
        <button type="button">
          Explore More
          <i className="ri-arrow-right-up-long-line"></i>
        </button>
      </div>
    </div>
    <div className="service__cards">
      <TrainingCard />
      <CourtAccessCard />
    </div>
  </section>
  );
};

export default Services;
