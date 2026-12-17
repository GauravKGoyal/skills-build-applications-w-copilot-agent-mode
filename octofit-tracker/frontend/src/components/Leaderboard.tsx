import { useApiResource } from '../api/useApiResource.js';
import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const state = useApiResource<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard');

  return (
    <CapabilityCard title="Leaderboard" description="Compare team point totals.">
      {state.status === 'loading' && <p role="status">Loading leaderboard...</p>}
      {state.status === 'error' && <p role="alert">Unable to load leaderboard: {state.message}</p>}
      {state.status === 'success' && state.data.leaderboard.length === 0 && <p>No leaderboard rankings yet.</p>}
      {state.status === 'success' && state.data.leaderboard.length > 0 && (
        <div className="table-responsive">
          <table className="table">
            <caption className="visually-hidden">Team leaderboard</caption>
            <thead>
              <tr><th scope="col">Rank</th><th scope="col">Team</th><th scope="col">Points</th></tr>
            </thead>
            <tbody>
              {state.data.leaderboard.map((entry) => (
                <tr key={entry.rank}>
                  <th scope="row">{entry.rank}</th>
                  <td>{entry.teamName}</td>
                  <td>{entry.totalPoints}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </CapabilityCard>
  );
}
