import TeamCard from './TeamCard.jsx'

function TeamList({ teams }) {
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

