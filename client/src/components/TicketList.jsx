const priorityNames = {
  0: "נמוכה",
  1: "בינונית",
  2: "גבוהה"
};

function TicketList({ tickets, onStatusChange, onDeleteTicket, actionLoadingId }) {
  if (tickets.length === 0) {
    return <p className="empty-message">לא נמצאו קריאות שירות.</p>;
  }

  return (
    <div className="ticket-table-container">
      <table className="ticket-table">
        <thead>
          <tr>
            <th>כותרת</th>
            <th>תיאור</th>
            <th>דחיפות</th>
            <th>סטטוס</th>
            <th>תאריך פתיחה</th>
            <th>פעולות</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>{ticket.title}</td>
              <td>{ticket.description}</td>
              <td>
                <span className={`badge priority-${ticket.priority}`}>
                  {priorityNames[ticket.priority]}
                </span>
              </td>

              <td>
                <select
                  value={ticket.status}
                  disabled={actionLoadingId === ticket.id}
                  onChange={(e) =>
                    onStatusChange(ticket.id, Number(e.target.value))
                  }
                >
                  <option value={0}>פתוחה</option>
                  <option value={1}>בטיפול</option>
                  <option value={2}>סגורה</option>
                </select>
              </td>

              <td>
                {new Date(ticket.createdAt).toLocaleDateString("he-IL")}
              </td>

              <td>
                <button
                  className="delete-button"
                  disabled={actionLoadingId === ticket.id}
                  onClick={() => onDeleteTicket(ticket.id)}
                >
                  {actionLoadingId === ticket.id ? "מעבד..." : "מחיקה"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TicketList;