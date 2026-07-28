import DataDisc from "./DataDisc";

const DataStat = ({ label, discs, value }) => {
  return (
    <div className="data-stat">
      <span className="data-label">{label}</span>
      <div className="data-graph">
        {Array.from({ length: discs }).map((_, index) => (
          <DataDisc key={index} />
        ))}
      </div>
      <span className="data-value">{value}</span>
    </div>
  );
};

export default DataStat;
