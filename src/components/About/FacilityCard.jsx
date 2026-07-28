const FacilityCard = () => {
  return (
    <article className="about-card facility-card">
      <div className="facility__badge">
        <i className="ri-ping-pong-fill"></i>
      </div>
      <p>
        <span>Professional hard courts</span> with tournament-grade lighting & climate control - play in <span>perfect conditions, in any season.</span>
      </p>

      <div className="game-mode">
        <div className="game-mode__ctrl-bg">
          <div className="game-mode__switch"></div>
        </div>
        <span>Game Mode</span>
      </div>
    </article>
  );
};

export default FacilityCard;
