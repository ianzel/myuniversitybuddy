import StudentProfileCard from "./components/StudentProfileCard"
import FAQSection from "./components/FAQSection"
import "./App.css"

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1 className="title">MyUniversityBuddy</h1>
        <p className="subtitle">Your simple student companion app</p>

        <div className="content">
          <StudentProfileCard />
          <FAQSection />
        </div>
      </div>
    </div>
  )
}

export default App