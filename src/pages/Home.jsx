import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../index.css"


export default function Home() {
  const navigate = useNavigate();

  const [team1, setTeam1] = useState("");
  const [team2, setTeam2] = useState("");

  const [tossCaller, setTossCaller] = useState("");
  const [tossChoice, setTossChoice] = useState("");

  const [tossWinner, setTossWinner] = useState("");
  const [tossResult, setTossResult] = useState("");

  const [decision, setDecision] = useState("");
  const [matchStarted, setMatchStarted] = useState(false);

  const handleToss = () => {
    if (!team1 || !team2) {
      alert("Enter both team names");
      return;
    }

    if (!tossCaller) {
      alert("Select toss calling team");
      return;
    }

    if (!tossChoice) {
      alert("Choose Heads or Tails");
      return;
    }

    const actualToss = Math.random() < 0.5 ? "Heads" : "Tails";

    const otherTeam = tossCaller === team1 ? team2 : team1;

    const winner = tossChoice === actualToss ? tossCaller : otherTeam;

    setTossResult(actualToss);
    setTossWinner(winner);
  };

  const handleStartMatch = () => {
    if (!decision) {
      alert("Choose Bat or Bowl");
      return;
    }
    navigate("/score", {
    state: {
      team1,
      team2,
      tossWinner,
      decision,
    },
  });
    setMatchStarted(true);
  };

  return (
    <div className="bg-container">
      <h1 className="appname">cricSkorer</h1>

      {/* Team Names */}
      <div>
        <input
        className="inputbox"
          type="text"
          placeholder="Enter Team 1"
          value={team1}
          onChange={(e) => setTeam1(e.target.value)}
        />

        <br /><br />

        <input
        className="inputbox"
          type="text"
          placeholder="Enter Team 2"
          value={team2}
          onChange={(e) => setTeam2(e.target.value)}
        />
      </div>

      <hr />

      {/* Toss Calling Team */}
      <h2>Select Toss Calling Team</h2>

      <label className="radiobtn">
        <input
          type="radio"
          name="caller"
          value={team1}
          onChange={(e) => setTossCaller(e.target.value)}
        />
        {team1 || "Team 1"}
      </label>

      <br />

      <label className="radiobtn">
        <input
          type="radio"
          name="caller"
          value={team2}
          onChange={(e) => setTossCaller(e.target.value)}
        />
        {team2 || "Team 2"}
      </label>

      <hr />

      {/* Heads or Tails */}
      <h2>Choose Heads or Tails</h2>

      <label className="radiobtn">
        <input
          type="radio"
          name="toss"
          value="Heads"
          onChange={(e) => setTossChoice(e.target.value)}
        />
        Heads
      </label>

      <br />

      <label className="radiobtn">
        <input 
          type="radio"
          name="toss"
          value="Tails"
          onChange={(e) => setTossChoice(e.target.value)}
        />
        Tails
      </label>

      <br /><br />

      <button className="tossbutton" onClick={handleToss}>Toss Now</button>

      {/* Toss Result */}
      {tossWinner && (
        <div>
          <h2>Toss Result: {tossResult}</h2>
          <h2>{tossWinner} won the toss</h2>

          <hr />

          {/* Bat or Bowl */}
          <h2>{tossWinner} choose Bat or Bowl</h2>

          <label>
            <input
              type="radio"
              name="decision"
              value="Bat"
              onChange={(e) => setDecision(e.target.value)}
            />
            Bat
          </label>

          <br />

          <label>
            <input
              type="radio"
              name="decision"
              value="Bowl"
              onChange={(e) => setDecision(e.target.value)}
            />
            Bowl
          </label>

          <br /><br />

          <button className="tossbutton" onClick={handleStartMatch}>
            Start Match
          </button>
        </div>
      )}

      {/* Match Started
      {matchStarted && (
        <div>
          <hr />
          <h1>Match Started 🏏</h1>
          <h2>
            {decision === "Bat"
              ? `${tossWinner} will bat first`
              : `${tossWinner} will bowl first`}
          </h2>
        </div>
      )} */}
    </div>
  );
}