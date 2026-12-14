import { Link } from 'react-router-dom';

export default function EventCard({ event, onDelete }) {
  return (
    <article className="event-card">
      <div className="event-card-header">
        <div>
          <h3 className="event-title">{event.title}</h3>
          <p className="event-meta">
            <span>{event.date}</span> • <span>{event.time}</span> •{' '}
            <span>{event.location}</span>
          </p>
        </div>
        {event.aiAssisted && (
          <span className="ai-badge" title="Created or refined with AI assistance">
            AI-Assisted
          </span>
        )}
      </div>

      <p className="event-description">{event.description}</p>

      <div className="event-card-actions">
        <Link to={`/events/${event.id}/edit`} className="btn btn-secondary btn-sm">
          Edit
        </Link>
        <button
          type="button"
          onClick={() => onDelete(event.id)}
          className="btn btn-danger btn-sm"
        >
          Delete
        </button>
      </div>
    </article>
  );
}