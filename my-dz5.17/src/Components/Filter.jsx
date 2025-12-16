import { usePhonebook } from '../context/PhonebookContext';

export default function Filter() {
  const { filter, setFilter } = usePhonebook();

  return (
    <input
      className="filter-input"
      type="text"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      placeholder="Search contacts..."
    />
  );
}