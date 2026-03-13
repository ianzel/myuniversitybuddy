import { useState } from "react"
import StudentProfileCard from "./components/StudentProfileCard"
import FAQSection from "./components/FAQSection"
import "./App.css"

function App() {
  const [page, setPage] = useState("dashboard")

  return (
    <div className="app">
      <header className="navbar">
        <h1>MyUniversityBuddy</h1>
      </header>

      <main className="container">

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <div className="dashboard">
            <h2>Welcome to MyUniversityBuddy 👋</h2>
            <p>Select what you want to view:</p>

            <div className="buttons">
              <button onClick={() => setPage("profile")}>
                Student Profile
              </button>

              <button onClick={() => setPage("faq")}>
                FAQ Section
              </button>
            </div>
          </div>
        )}

        {/* PROFILE PAGE */}
        {page === "profile" && (
          <div className="pageContent">
  <button className="backBtn" onClick={() => setPage("dashboard")}>
    ← Back to Dashboard
  </button>

  <StudentProfileCard />
</div>
        )}

        {/* FAQ PAGE */}
        {page === "faq" && (
         <div className="pageContent">
  <button className="backBtn" onClick={() => setPage("dashboard")}>
    ← Back to Dashboard
  </button>

  <FAQSection />
</div>
        )}

      </main>
    </div>
  )
}

export default App