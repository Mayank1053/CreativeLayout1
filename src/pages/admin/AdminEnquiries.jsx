/**
 * AdminEnquiries — list, read, handle, and delete enquiries.
 */
import { useState, useEffect } from "react";
import { getEnquiries, updateEnquiry, deleteEnquiry } from "../../api";
import "./AdminEnquiries.css";

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  const fetchEnquiries = () => {
    setLoading(true);
    getEnquiries()
      .then((res) => {
        setEnquiries(res.data?.enquiries || res.data || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleToggle = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleMarkHandled = async (id) => {
    try {
      await updateEnquiry(id, { handled: true });
      setEnquiries((prev) =>
        prev.map((e) => ((e._id || e.id) === id ? { ...e, handled: true } : e)),
      );
    } catch {
      alert("Failed to update enquiry.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this enquiry?")) return;
    try {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((e) => (e._id || e.id) !== id));
    } catch {
      alert("Failed to delete enquiry.");
    }
  };

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="admin-enquiries">
      <div className="admin-enquiries__header">
        <h2>Enquiries</h2>
        <span className="admin-enquiries__count">{enquiries.length} total</span>
      </div>

      {loading ? (
        <p className="admin-enquiries__loading">Loading…</p>
      ) : enquiries.length === 0 ? (
        <div className="admin-enquiries__empty">
          <p>No enquiries yet.</p>
        </div>
      ) : (
        <div className="admin-enquiries__list">
          {enquiries.map((enq) => {
            const eid = enq._id || enq.id;
            const isExpanded = expandedId === eid;

            return (
              <div
                key={eid}
                className={`enquiry-card ${enq.handled ? "enquiry-card--handled" : ""}`}
              >
                {/* Header row — clickable to expand */}
                <button
                  className="enquiry-card__header"
                  onClick={() => handleToggle(eid)}
                >
                  <div className="enquiry-card__info">
                    <span className="enquiry-card__name">{enq.name}</span>
                    <span className="enquiry-card__email">{enq.email}</span>
                  </div>
                  <div className="enquiry-card__meta">
                    {enq.handled && (
                      <span className="enquiry-card__badge">Handled</span>
                    )}
                    <span className="enquiry-card__date">
                      {formatDate(enq.createdAt || enq.date)}
                    </span>
                    <span
                      className={`enquiry-card__chevron ${isExpanded ? "enquiry-card__chevron--open" : ""}`}
                    >
                      ▾
                    </span>
                  </div>
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="enquiry-card__body">
                    {enq.phone && (
                      <p className="enquiry-card__phone">
                        <strong>Phone:</strong> {enq.phone}
                      </p>
                    )}
                    <p className="enquiry-card__message">{enq.message}</p>

                    <div className="enquiry-card__actions">
                      {!enq.handled && (
                        <button
                          onClick={() => handleMarkHandled(eid)}
                          className="btn-sm btn-sm--edit"
                        >
                          Mark as Handled
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(eid)}
                        className="btn-sm btn-sm--delete"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
