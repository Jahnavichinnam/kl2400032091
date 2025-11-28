import { useState } from "react";
import "./App.css";

export default function App() {
  const events = [
    {
      id: 1,
      title: "Tech Conference 2025",
      date: "15 Jan 2025",
      description: "A conference on emerging technologies and innovations.",
    },
    {
      id: 2,
      title: "AI Summit",
      date: "28 Feb 2025",
      description: "Discussions on AI trends and real-world applications.",
    },
  ];

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [open, setOpen] = useState(false);

  const openModal = (event) => {
    setSelectedEvent(event);
    setOpen(true);
  };

  const closeModal = () => {
    setSelectedEvent(null);
    setOpen(false);
  };

  return (
    <div className="page-container">
      <h1 className="title">Upcoming Events</h1>

      <div className="event-list">
        {events.map((event) => (
          <div
            key={event.id}
            className="event-card"
            onClick={() => openModal(event)}
          >
            <h2>{event.title}</h2>
            <p>{event.date}</p>
          </div>
        ))}
      </div>

      {open && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{selectedEvent.title}</h2>
            <p className="modal-date">{selectedEvent.date}</p>
            <p className="modal-desc">{selectedEvent.description}</p>

            <button className="close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
