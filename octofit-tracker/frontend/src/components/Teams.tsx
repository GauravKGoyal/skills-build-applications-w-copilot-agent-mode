import { useApiResource } from '../api/useApiResource.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = { _id?: string; name: string; mascot?: string; members: string[] };

export default function Teams() {
  const state = useApiResource<{ teams: Team[] }>('/api/teams');

  return (
    <CapabilityCard title="Teams" description="Manage teams and members.">
      {state.status === 'loading' && <p role="status">Loading teams...</p>}
      {state.status === 'error' && <p role="alert">Unable to load teams: {state.message}</p>}
      {state.status === 'success' && state.data.teams.length === 0 && <p>No teams yet.</p>}
      {state.status === 'success' && state.data.teams.length > 0 && (
        <ul className="list-group">
          {state.data.teams.map((team, index) => (
            <li className="list-group-item" key={team._id ?? index}>
              <strong>{team.name}</strong>
              {team.mascot && <span> — Mascot: {team.mascot}</span>}
              <span> — {team.members.length} {team.members.length === 1 ? 'member' : 'members'}</span>
            </li>
          ))}
        </ul>
      )}
    </CapabilityCard>
  );
}
