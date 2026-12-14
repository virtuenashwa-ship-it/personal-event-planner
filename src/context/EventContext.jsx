import { createContext, useContext, useState } from 'react';
import {
  AI_REVIEW_NOTICE,
  generateEventAssistance,
} from '../services/aiService';
import { useAuth } from './AuthContext';

const EventContext = createContext(null);

// Manages event CRUD actions alongside shared AI assistant state
// so both the form and AI panel stay synchronized via Context.
export function EventProvider({ children }) {
  const { currentUser } = useAuth();
  const [events, setEvents] = useState([]);

  // Shared AI assistant state across views
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [aiSource, setAiSource] = useState('');
  const [aiReviewNotice, setAiReviewNotice] = useState(AI_REVIEW_NOTICE);

  // Scope events to the logged-in user and sort chronologically by date & time
  const userEvents = currentUser
    ? events
        .filter((event) => event.userId === currentUser.id)
        .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
    : [];

  function addEvent(eventData) {
    if (!currentUser) return null;

    const newEvent = {
      id: crypto.randomUUID(),
      userId: currentUser.id,
      title: eventData.title.trim(),
      date: eventData.date,
      time: eventData.time,
      location: eventData.location.trim(),
      description: eventData.description.trim(),
      aiAssisted: Boolean(eventData.aiAssisted),
    };

    setEvents((prevEvents) => [...prevEvents, newEvent]);
    return newEvent;
  }

  function updateEvent(eventId, updatedData) {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === eventId
          ? {
              ...event,
              title: updatedData.title.trim(),
              date: updatedData.date,
              time: updatedData.time,
              location: updatedData.location.trim(),
              description: updatedData.description.trim(),
              aiAssisted: Boolean(updatedData.aiAssisted),
            }
          : event
      )
    );
  }

  function deleteEvent(eventId) {
    setEvents((prevEvents) => prevEvents.filter((event) => event.id !== eventId));
  }

  function getEventById(eventId) {
    return userEvents.find((event) => event.id === eventId) || null;
  }

  // Triggers async AI generation and updates loading, error, and suggestion state
  async function requestAiSuggestion(eventDetails) {
    setAiLoading(true);
    setAiError('');

    try {
      const result = await generateEventAssistance(eventDetails);
      setAiSuggestion(result.content);
      setAiSource(result.source);
      setAiReviewNotice(result.reviewNotice);
      return { success: true, content: result.content };
    } catch (error) {
      setAiError(error.message || 'Unable to generate AI content right now.');
      return { success: false, error: error.message };
    } finally {
      setAiLoading(false);
    }
  }

  // Resets AI panel state when leaving or switching event forms
  function clearAiState() {
    setAiLoading(false);
    setAiError('');
    setAiSuggestion('');
    setAiSource('');
    setAiReviewNotice(AI_REVIEW_NOTICE);
  }

  const value = {
    events: userEvents,
    addEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    aiState: {
      loading: aiLoading,
      error: aiError,
      suggestion: aiSuggestion,
      source: aiSource,
      reviewNotice: aiReviewNotice,
    },
    setAiSuggestion,
    requestAiSuggestion,
    clearAiState,
  };

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
}

export function useEvents() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider.');
  }
  return context;
}