import { TEAM, PROJECT } from '../team'

const QuienesSomosPage = () => {
  return (
    <section>
      <h1>¿Quiénes somos?</h1>

      <h2>Objetivo del proyecto</h2>
      <p>{PROJECT.objective}</p>

      <h2>¿Por qué elegimos esta API?</h2>
      <p>{PROJECT.apiReason}</p>

      <h2>Integrantes</h2>
      <div className="team-grid">
        {TEAM.map((member) => (
          <article className="team-card" key={member.name}>
            <img
              src={member.photo}
              alt={member.name}
              className="team-photo"
              onError={(e) => {
                e.currentTarget.style.visibility = 'hidden'
              }}
            />
            <h3>{member.name}</h3>
            <p>{member.bio1}</p>
            <p>{member.bio2}</p>
            <p>{member.bio3}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default QuienesSomosPage
