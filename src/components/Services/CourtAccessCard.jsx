const CourtAccessCard = () => {
  return (
    <article className="service-card courtAccess-card">
      <header className="service-card__header">
        <div className="header-badge">
          <span>Court Access</span>
        </div>

        <div className="service-label">
          <p>Hourly Court Rental</p>
        </div>
      </header>

      <footer className="service-card__footer">
        <p>Step into a space built for players - to grow, compete, and thrive.</p>
        <div className="switch__group">
          <i className="ri-arrow-left-long-line left-switch"></i>
          <i className="ri-arrow-right-long-line right-switch"></i>
        </div>
      </footer>
    </article>
  );
};

export default CourtAccessCard;
