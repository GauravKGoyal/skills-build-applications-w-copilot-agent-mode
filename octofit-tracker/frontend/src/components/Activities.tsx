import { useApiResource } from '../api/useApiResource.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = { _id?: string; type: string; minutes: number; points: number };

export default function Activities() {
  const state = useApiResource<{ activities: Activity[] }>('/api/activities');

  return (
    <CapabilityCard title="Activities" description="Track student activity minutes and points.">
      {state.status === 'loading' && <p role="status">Loading activities...</p>}
      {state.status === 'error' && <p role="alert">Unable to load activities: {state.message}</p>}
      {state.status === 'success' && state.data.activities.length === 0 && <p>No activities yet.</p>}
      {state.status === 'success' && state.data.activities.length > 0 && (
        <ul className="list-group">
          {state.data.activities.map((activity, index) => (
            <li className="list-group-item" key={activity._id ?? index}>
              <strong>{activity.type}</strong> — {activity.minutes} minutes, {activity.points} points
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
