import './App.css'
import Header from './components/Header.jsx'
import TeamList from './components/TeamList.jsx'
import teamsData from './CollegeBasketballTeams.json'

function App() {
  const teams = teamsData.teams

  return (
    <div className="app">
      <Header />
      <main>
        <TeamList teams={teams} />
      </main>
    </div>
  )
}

export default App
