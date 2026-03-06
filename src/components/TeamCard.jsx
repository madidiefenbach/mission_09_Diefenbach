/**
 * TeamCard component: one card per school.
 * Displays school name, mascot, and location (city, state) from props.
 */
function TeamCard({ school, mascot, city, state }) {
  return (
    <article className="team-card">
      <h2 className="team-name">{school}</h2>
      <p className="team-mascot">{mascot}</p>
      <p className="team-location">
        {city}, {state}
      </p>
    </article>
  )
}

export default TeamCard

