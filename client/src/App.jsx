import { useCallback, useEffect, useState } from "react";
import {
  getTickets,
  createTicket,
  updateTicketStatus,
  deleteTicket,
} from "./services/ticketService";

import TicketList from "./components/TicketList";
import TicketFilters from "./components/TicketFilters";
import TicketForm from "./components/TicketForm";
import ConfirmModal from "./components/ConfirmModal";
import "./App.css";

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [ticketToDelete, setTicketToDelete] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [searchText, setSearchText] = useState("");

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getTickets();
      setTickets(data);
    } catch (err) {
      console.error("Error loading tickets:", err);
      setError("לא הצלחנו לטעון את הקריאות. בדוק את החיבור לאינטרנט ונסה שוב.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => setSuccessMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  const handleCreateTicket = async (ticket) => {
    const newTicket = await createTicket(ticket);
    setTickets((prevTickets) => [newTicket, ...prevTickets]);
    setShowForm(false);
    setSuccessMessage("הקריאה נפתחה בהצלחה.");
  };

  const handleStatusChange = async (id, newStatus) => {
    setActionError("");
    setActionLoadingId(id);

    try {
      await updateTicketStatus(id, newStatus);

      setTickets((prevTickets) =>
        prevTickets.map((ticket) =>
          ticket.id === id ? { ...ticket, status: newStatus } : ticket,
        ),
      );
    } catch (err) {
      console.error("Error updating ticket status:", err);
      setActionError("לא הצלחנו לעדכן את סטטוס הקריאה. נסי שוב בעוד רגע.");
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteTicket = (id) => {
    setTicketToDelete(id);
  };

  const confirmDelete = async () => {
    const id = ticketToDelete;
    setTicketToDelete(null);
    setActionError("");
    setActionLoadingId(id);

    try {
      await deleteTicket(id);

      setTickets((prevTickets) =>
        prevTickets.filter((ticket) => ticket.id !== id),
      );
    } catch (err) {
      console.error("Error deleting ticket:", err);
      setActionError("לא הצלחנו למחוק את הקריאה. נסה שוב בעוד רגע.");
    } finally {
      setActionLoadingId(null);
    }
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus =
      statusFilter === "" || ticket.status === Number(statusFilter);

    const matchesPriority =
      priorityFilter === "" || ticket.priority === Number(priorityFilter);

    const matchesSearch = ticket.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return matchesStatus && matchesPriority && matchesSearch;
  });

  return (
    <div className="app-container" dir="rtl">
      <header className="page-header">
        <h1>ניהול קריאות שירות</h1>
        <button
          type="button"
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          + פתיחת קריאה
        </button>
      </header>

      <section className="panel">
        <TicketFilters
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          searchText={searchText}
          setSearchText={setSearchText}
        />

        {actionError && (
          <p className="error-message panel-message" role="alert">
            {actionError}
          </p>
        )}

        {loading && (
          <div className="loading-state" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true"></span>
            <span>טוען קריאות מהשרת...</span>
          </div>
        )}

        {error && (
          <div className="error-state" role="alert">
            <p className="error-message">{error}</p>
            <button
              type="button"
              className="retry-button"
              onClick={fetchTickets}
            >
              נסי שוב
            </button>
          </div>
        )}

        {!loading && !error && (
          <TicketList
            tickets={filteredTickets}
            onStatusChange={handleStatusChange}
            onDeleteTicket={handleDeleteTicket}
            actionLoadingId={actionLoadingId}
          />
        )}
      </section>

      {showForm && (
        <TicketForm
          onTicketCreated={handleCreateTicket}
          onClose={() => setShowForm(false)}
        />
      )}

      {ticketToDelete !== null && (
        <ConfirmModal
          title="מחיקת קריאה"
          message="האם אתה בטוח שברצונך למחוק את הקריאה? לא ניתן לשחזר אותה."
          confirmText="מחיקה"
          onConfirm={confirmDelete}
          onCancel={() => setTicketToDelete(null)}
        />
      )}

      {successMessage && (
        <div className="toast" role="status">
          {successMessage}
        </div>
      )}
    </div>
  );
}

export default App;
