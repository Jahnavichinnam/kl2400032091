import { useState } from "react";

export default function EventPortal() {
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
    setOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {events.map((event) => (
        <div
          key={event.id}
          className="cursor-pointer rounded-2xl shadow p-4 hover:shadow-lg transition"
          onClick={() => openModal(event)}
        >
          <h2 className="text-xl font-semibold mb-2">{event.title}</h2>
          <p className="text-sm opacity-80">{event.date}</p>
        </div>
      ))}

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-2">{selectedEvent?.title}</h2>

            <p className="text-sm mb-4 opacity-80">{selectedEvent?.date}</p>

            <p className="text-base mb-6">{selectedEvent?.description}</p>

            <button
              onClick={closeModal}
              className="w-full bg-black text-white p-2 rounded-2xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
