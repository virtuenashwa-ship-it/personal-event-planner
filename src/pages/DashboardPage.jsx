import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const { events, deleteEvent } = useEvents();

  return (
    <section className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Upcoming Events</h1>
          <p className="page-subtitle">
            Welcome back, {currentUser?.name}. Here is your current schedule.
          </p>
        </div>

        <Link to="/events/new" className="btn btn-primary">
          + Add Event
        </Link>
      </div>

      {events.length === 0 ? (
        <div className="empty-state">
          <h2>No events scheduled yet</h2>
          <p>
            Create your first event or use the AI Event Assistant to draft a description and agenda.
          </p>
          <Link to="/events/new" className="btn btn-primary">
            Create Your First Event
          </Link>
        </div>
      ) : (
        <div className="events-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onDelete={deleteEvent}
            />
          ))}
        </div>
      )}
    </section>
  );
}