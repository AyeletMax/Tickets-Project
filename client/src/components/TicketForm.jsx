import { useEffect, useState } from "react";

function TicketForm({ onTicketCreated, onClose }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("1");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [onClose]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const hasTitle = title.trim() !== "";
        const hasDescription = description.trim() !== "";

        if (!hasTitle && !hasDescription) {
            setError("יש למלא כותרת ותיאור.");
            return;
        }

        if (!hasTitle) {
            setError("יש למלא כותרת.");
            return;
        }

        if (!hasDescription) {
            setError("יש למלא תיאור הבעיה.");
            return;
        }

        try {
            setSaving(true);

            await onTicketCreated({
                title: title.trim(),
                description: description.trim(),
                priority: Number(priority)
            });
        } catch (err) {
            console.error("Error creating ticket:", err);
            setError("לא ניתן ליצור את הקריאה. נסה שוב.");
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <form
                className="modal ticket-form"
                onSubmit={handleSubmit}
                onClick={(e) => e.stopPropagation()}
                dir="rtl"
                role="dialog"
                aria-modal="true"
                aria-labelledby="ticket-form-title"
                noValidate
            >
                <h2 id="ticket-form-title">פתיחת קריאה חדשה</h2>

                <div className="form-field">
                    <label htmlFor="title">כותרת</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="הכניסי כותרת לקריאה"
                        maxLength={200}
                        autoFocus
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="description">תיאור הבעיה</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="תאר את הבעיה..."
                        rows="4"
                    />
                </div>

                <div className="form-field">
                    <label htmlFor="priority">רמת דחיפות</label>
                    <select
                        id="priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="0">נמוכה</option>
                        <option value="1">בינונית</option>
                        <option value="2">גבוהה</option>
                    </select>
                </div>

                {error && <p className="error-message">{error}</p>}

                <div className="modal-actions">
                    <button type="submit" disabled={saving}>
                        {saving ? "שומר..." : "פתיחת קריאה"}
                    </button>
                    <button
                        type="button"
                        className="secondary-button"
                        onClick={onClose}
                        disabled={saving}
                    >
                        ביטול
                    </button>
                </div>
            </form>
        </div>
    );
}

export default TicketForm;