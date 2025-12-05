import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "../styles/score.css";

function Score() {
  const navigate = useNavigate();
  const score = useSelector((state) => state.hi.mark);

  return (
    <div className="score-container">
      <div className="score-card">
        <h1 className="score-title">🎉 Quiz Complete!</h1>
        <h2 className="score-value">Your Final Score: <span>{score}</span></h2>
        <button className="play-again-btn" onClick={() => navigate("/fun")}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default Score;

