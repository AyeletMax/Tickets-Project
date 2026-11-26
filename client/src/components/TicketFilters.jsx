function TicketFilters({
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  searchText,
  setSearchText,
}) {
  return (
    <div className="ticket-filters" dir="rtl">
      <input
        id="searchText"
        type="text"
        className="search-input"
        placeholder="חיפוש לפי כותרת..."
        aria-label="חיפוש לפי כותרת"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      <select
        id="statusFilter"
        className="status-select"
        aria-label="סינון לפי סטטוס"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="">סטטוס</option>
        <option value="0">פתוחה</option>
        <option value="1">בטיפול</option>
        <option value="2">סגורה</option>
      </select>

      <select
        id="priorityFilter"
        className="priority-select"
        aria-label="סינון לפי רמת דחיפות"
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value)}
      >
        <option value="">דחיפות</option>
        <option value="0">נמוכה</option>
        <option value="1">בינונית</option>
        <option value="2">גבוהה</option>
      </select>
    </div>
  );
}

export default TicketFilters;
