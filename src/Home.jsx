import { useNavigate } from "react-router-dom";
import "./styles/style.css"

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title">🧠 Welcome to the Quiz App</h1>
        <p className="home-subtitle">
          Test your knowledge and challenge yourself!
        </p>
        <button className="home-button" onClick={() => navigate("/fun")}>
          Start Quiz
        </button>
      </div>
    </div>
  );
}

export default Home;
