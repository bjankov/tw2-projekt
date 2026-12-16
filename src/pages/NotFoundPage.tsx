import { Link } from 'react-router'

const NotFoundPage = () => (
  <>
    <h1 className="h3">Stranica ne postoji</h1>
    <p>Adresa koju ste upisali ne odgovara nijednoj stranici aplikacije.</p>
    <Link to="/devices">Natrag na popis uređaja</Link>
  </>
)

export default NotFoundPage
