export default function Filter({ value, onChange }) {
  return (
    <input
      className="filter-input"
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search contacts..."
    />
  );
}