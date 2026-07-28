import DataStat from "./DataStat";

const StatsCard = () => {
  return (
    <article className="about-card stats-card">
      <header className="stat__header">
        <h1>100+</h1>
        <h3>Pro Coaches</h3>
        <p>
          Certified professionals ready to boost your game from first serve to
          tournament level.
        </p>
      </header>

      <footer className="stat__footer">
        <DataStat label="Beginner" discs={11} value={55} />

        <DataStat label="Intermediate" discs={9} value={40} />

        <DataStat label="Advanced" discs={7} value={35} />
      </footer>
    </article>
  );
};

export default StatsCard;
