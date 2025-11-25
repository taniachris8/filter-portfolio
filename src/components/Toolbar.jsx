export function Toolbar({ filters, selected, onSelectFilter }) {
  return (
    <>
      <div className="buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => onSelectFilter(filter)}
            className={filter === selected ? "active-btn" : "btn"}>
            {filter}
          </button>
        ))}
      </div>
    </>
  );
}
