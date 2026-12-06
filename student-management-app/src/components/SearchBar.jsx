// A "controlled" component: the value lives in App's state,
// and this component just shows it and reports changes.
export default function SearchBar({ searchTerm, onSearchChange, sortBy, onSortChange }) {
  return (
    <div className="toolbar">
      <input
        type="search"
        className="search"
        placeholder="Search by name, email or phone..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search students"
      />
      <select className="sort" value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort students">
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="name-asc">Name A to Z</option>
        <option value="name-desc">Name Z to A</option>
      </select>
    </div>
  );
}
