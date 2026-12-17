import { useApiResource } from '../api/useApiResource.js';
import { CapabilityCard } from './CapabilityCard.js';

type WorkoutSuggestion = {
  _id?: string;
  title: string;
  focus?: string;
  minutes?: number;
  difficulty?: string;
  reason?: string;
};

const userEmail = 'mona@example.com';

export default function Workouts() {
  const path = `/api/workouts/suggestions/${encodeURIComponent(userEmail)}`;
  const state = useApiResource<{ suggestions: WorkoutSuggestion[] }>(path);

  return (
    <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
      {state.status === 'loading' && <p role="status">Loading workout suggestions...</p>}
      {state.status === 'error' && <p role="alert">Unable to load workout suggestions: {state.message}</p>}
      {state.status === 'success' && state.data.suggestions.length === 0 && <p>No workout suggestions yet.</p>}
      {state.status === 'success' && state.data.suggestions.length > 0 && (
        <ul className="list-group">
          {state.data.suggestions.map((suggestion, index) => (
            <li className="list-group-item" key={suggestion._id ?? `${suggestion.title}-${index}`}>
              <strong>{suggestion.title}</strong>
              {suggestion.focus && <span> — Focus: {suggestion.focus}</span>}
              {suggestion.minutes !== undefined && <span> — {suggestion.minutes} minutes</span>}
              {suggestion.difficulty && <span> — {suggestion.difficulty}</span>}
              {suggestion.reason && <p className="mb-0 mt-1">{suggestion.reason}</p>}
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
