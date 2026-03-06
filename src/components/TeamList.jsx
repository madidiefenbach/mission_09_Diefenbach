import TeamCard from './TeamCard.jsx'

/**
 * TeamList component: shows every team from the JSON as a card.
 * Receives the teams array as a prop and maps each team to a TeamCard.
 */
function TeamList({ teams }) {
  // Handle missing or empty data so the UI doesn't break
  if (!teams || teams.length === 0) {
    return <p className="empty-message">No teams to display.</p>
  }

  return (
    <section className="team-list">
      {teams.map((team) => (
        <TeamCard
          key={team.tid}
          school={team.school}
          mascot={team.name}
          city={team.city}
          state={team.state}
        />
      ))}
    </section>
  )
}

export default TeamList

