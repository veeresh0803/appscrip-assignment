
import "./App.css"

function Filters() {
  return (
    <div className="filters">
      <h3>Filters</h3>
      <label>
        <input type="checkbox" /> Men's Clothing
      </label>
      <label>
        <input type="checkbox" /> Women's Clothing
      </label>
      <label>
        <input type="checkbox" /> Electronics
      </label>
      <label>
        <input type="checkbox" /> Jewelry
      </label>
    </div>
  );
}

export default Filters;
