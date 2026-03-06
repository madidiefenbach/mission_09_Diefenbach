import './App.css'
import Header from './components/Header.jsx'
import TeamList from './components/TeamList.jsx'
import Footer from './components/Footer.jsx'
import teamsData from './CollegeBasketballTeams.json'

/**
 * Root component for the NCAA basketball teams site.
 * Loads team data from the JSON file and lays out the heading, team list, and footer.
 */
function App() {
  // Pull the teams array from the imported JSON (data lives in file, not inline)
  const teams = teamsData.teams

  return (
    <div className="app">
      <Header />
      <main>
        <TeamList teams={teams} />
      </main>
      <Footer />
    </div>
  )
}

export default App
