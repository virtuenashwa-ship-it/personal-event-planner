import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AIAssistantPanel from '../components/AIAssistantPanel';
import { useEvents } from '../context/EventContext';

const INITIAL_FORM = {
  title: '',
  date: '',
  time: '',
  location: '',
  description: '',
};

// Shared form page used for both creating (/events/new) and editing (/events/:id/edit)
export default function EventFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addEvent, updateEvent, getEventById, clearAiState } = useEvents();

  const isEditing = Boolean(id);
  const existingEvent = isEditing ? getEventById(id) : null;

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [aiAssisted, setAiAssisted] = useState(false);
  const [errors, setErrors] = useState({});

  // Sync form fields when switching between Add and Edit modes, and clear stale AI output
  useEffect(() => {
    clearAiState();

    if (isEditing && existingEvent) {
      setFormData({
        title: existingEvent.title,
        date: existingEvent.date,
        time: existingEvent.time,
        location: existingEvent.location,
        description: existingEvent.description,
      });
      setAiAssisted(Boolean(existingEvent.aiAssisted));
    } else if (!isEditing) {
      setFormData(INITIAL_FORM);
      setAiAssisted(false);
    }
  }, [id, isEditing]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  // Appends reviewed AI text into the event description and flags the event as AI-assisted
  function handleApplyAiSuggestion(suggestionText) {
    setFormData((prev) => ({
      ...prev,
      description: prev.description.trim()
        ? `${prev.description.trim()}\n\n${suggestionText.trim()}`
        : suggestionText.trim(),
    }));
    setAiAssisted(true);
    if (errors.description) {
      setErrors((prev) => ({ ...prev, description: '' }));
    }
  }

  function validateForm() {
    const nextErrors = {};
    if (!formData.title.trim()) nextErrors.title = 'Event name is required.';
    if (!formData.date) nextErrors.date = 'Event date is required.';
    if (!formData.time) nextErrors.time = 'Event time is required.';
    if (!formData.location.trim()) nextErrors.location = 'Location is required.';
    if (!formData.description.trim()) {
      nextErrors.description = 'Description is required (or apply an AI draft above).';
    }
    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validateForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const payload = { ...formData, aiAssisted };

    if (isEditing && existingEvent) {
      updateEvent(existingEvent.id, payload);
    } else {
      addEvent(payload);
    }

    clearAiState();
    navigate('/dashboard');
  }

  if (isEditing && !existingEvent) {
    return (
      <section className="page-container">
        <div className="empty-state">
          <h2>Event not found</h2>
          <p>The event you are trying to edit does not exist or was removed.</p>
          <Link to="/dashboard" className="btn btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>{isEditing ? 'Edit Event' : 'Add New Event'}</h1>
          <p className="page-subtitle">
            {isEditing
              ? 'Update your event details and save changes to your dashboard.'
              : 'Fill in the event details or use the AI assistant to draft content.'}
          </p>
        </div>
        <Link to="/dashboard" className="btn btn-secondary">
          Cancel
        </Link>
      </div>

      <div className="event-form-layout">
        <form onSubmit={handleSubmit} className="form-stack event-form-card" noValidate>
          <div className="form-group">
            <label htmlFor="event-title" className="field-label">
              Event Name
            </label>
            <input
              id="event-title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., Sprint Planning Workshop"
            />
            {errors.title && <p className="field-error">{errors.title}</p>}
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="event-date" className="field-label">
                Date
              </label>
              <input
                id="event-date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                className="input-field"
              />
              {errors.date && <p className="field-error">{errors.date}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="event-time" className="field-label">
                Time
              </label>
              <input
                id="event-time"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
                className="input-field"
              />
              {errors.time && <p className="field-error">{errors.time}</p>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="event-location" className="field-label">
              Location
            </label>
            <input
              id="event-location"
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., Conference Room B or Google Meet"
            />
            {errors.location && <p className="field-error">{errors.location}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="event-description" className="field-label">
              Description
            </label>
            <textarea
              id="event-description"
              name="description"
              rows={5}
              value={formData.description}
              onChange={handleChange}
              className="input-field"
              placeholder="Add event details, agenda notes, or preparation reminders..."
            />
            {errors.description && (
              <p className="field-error">{errors.description}</p>
            )}
          </div>

          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Save Changes' : 'Create Event'}
          </button>
        </form>

        <AIAssistantPanel
          eventForm={formData}
          onApplySuggestion={handleApplyAiSuggestion}
        />
      </div>
    </section>
  );
}