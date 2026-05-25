import "../index.css"

import { useLocation } from "react-router-dom";
import { useState } from "react";

import { useNavigate } from "react-router-dom";

export default function Score() {
  const location = useLocation();
  
  const navigate = useNavigate();

  const {
    team1,
    team2,
    tossWinner,
    decision,
  } = location.state;

  // MATCH SETTINGS
  const [maxOvers, setMaxOvers] = useState("");
  const [maxWickets, setMaxWickets] = useState("");

  // INNINGS
  const [innings, setInnings] = useState(1);

  // FIRST INNINGS DATA
  const [firstInningsData, setFirstInningsData] =
    useState(null);

  // MATCH STATUS
  const [matchEnded, setMatchEnded] =
    useState(false);

  const [winner, setWinner] = useState("");

  // TEAMS
  const battingFirst =
    decision === "Bat"
      ? tossWinner
      : tossWinner === team1
      ? team2
      : team1;

  const bowlingFirst =
    battingFirst === team1 ? team2 : team1;

  const [battingTeam, setBattingTeam] =
    useState(battingFirst);

  const [bowlingTeam, setBowlingTeam] =
    useState(bowlingFirst);

  // SCORE
  const [score, setScore] = useState(0);
  const [wickets, setWickets] = useState(0);

  // OVERS
  const [overs, setOvers] = useState(0);
  const [balls, setBalls] = useState(0);

  // CURRENT OVER + HISTORY
  const [currentOver, setCurrentOver] = useState([]);
  const [allOvers, setAllOvers] = useState([]);

  // TARGET
  const [target, setTarget] = useState(null);

  // LOCK SETTINGS AFTER MATCH START
  const [settingsLocked, setSettingsLocked] =
    useState(false);

  // START MATCH SETTINGS
  const startScoring = () => {
    if (!maxOvers || !maxWickets) {
      alert("Enter overs and wickets");
      return;
    }

    setSettingsLocked(true);
  };

  // END MATCH
  const finishMatch = (winnerTeam) => {
    setMatchEnded(true);
    setWinner(winnerTeam);
  };

  // SWITCH INNINGS
  const switchInnings = () => {
    // SAVE FIRST INNINGS
    setFirstInningsData({
      battingTeam,
      score,
      wickets,
      overs,
      balls,
      oversData: [...allOvers, currentOver],
    });

    // START SECOND INNINGS
    if (innings === 1) {
      setTarget(score + 1);

      setInnings(2);

      setBattingTeam(bowlingFirst);
      setBowlingTeam(battingFirst);

      // RESET SCORE
      setScore(0);
      setWickets(0);

      // RESET OVERS
      setOvers(0);
      setBalls(0);

      // RESET HISTORY
      setCurrentOver([]);
      setAllOvers([]);

      return;
    }

    // SECOND INNINGS COMPLETE
    if (score >= target) {
      finishMatch(battingTeam);
    } else {
      finishMatch(bowlingTeam);
    }
  };

  // CHECK INNINGS END
  const checkInningsEnd = (
    updatedOvers,
    updatedWickets
  ) => {
    // OVERS COMPLETED
    if (updatedOvers >= Number(maxOvers)) {
      switchInnings();
      return;
    }

    // WICKETS COMPLETED
    if (
      updatedWickets >= Number(maxWickets)
    ) {
      switchInnings();
    }
  };

  // UPDATE BALL
  const updateBall = (
    updatedCurrentOver,
    updatedWickets
  ) => {
    // OVER COMPLETE
    if (balls === 5) {
      const newOvers = overs + 1;

      const updatedOversHistory = [
        ...allOvers,
        updatedCurrentOver,
      ];

      setAllOvers(updatedOversHistory);

      setOvers(newOvers);

      setBalls(0);

      setCurrentOver([]);

      checkInningsEnd(
        newOvers,
        updatedWickets
      );
    } else {
      setBalls(prev => prev + 1);

      setCurrentOver(updatedCurrentOver);

      checkInningsEnd(
        overs,
        updatedWickets
      );
    }
  };

  // RUNS
  const handleRun = (run) => {
    if (!settingsLocked || matchEnded)
      return;

    const updatedOver = [
      ...currentOver,
      run,
    ];

    const updatedScore = score + run;

    setScore(updatedScore);

    updateBall(updatedOver, wickets);

    // TARGET CHASE COMPLETE
    if (
      innings === 2 &&
      updatedScore >= target
    ) {
      finishMatch(battingTeam);
    }
  };

  // WICKET
  const handleWicket = () => {
    if (!settingsLocked || matchEnded)
      return;

    const updatedWickets = wickets + 1;

    const updatedOver = [
      ...currentOver,
      "W",
    ];

    setWickets(updatedWickets);

    updateBall(
      updatedOver,
      updatedWickets
    );
  };

  // WIDE
  const handleWide = () => {
    if (!settingsLocked || matchEnded)
      return;

    const updatedScore = score + 0;

    setScore(updatedScore);

    setCurrentOver(prev => [
      ...prev,
      "WD",
    ]);

    // TARGET CHASE COMPLETE
    if (
      innings === 2 &&
      updatedScore >= target
    ) {
      finishMatch(battingTeam);
    }
  };

  // NO BALL
  const handleNoBall = () => {
    if (!settingsLocked || matchEnded)
      return;

    const updatedScore = score + 0;

    setScore(updatedScore);

    setCurrentOver(prev => [
      ...prev,
      "NB",
    ]);

    // TARGET CHASE COMPLETE
    if (
      innings === 2 &&
      updatedScore >= target
    ) {
      finishMatch(battingTeam);
    }
  };

  const handlehome = () => {
    navigate("/");
  };

  return (
    <div className="bg-container">
        <button className="home" onClick={handlehome}>
            Home
          </button>
      <h1 className="matchstart-heading">Match Started 🏏</h1>

      <h2 className="vs">
        {team1} vs {team2}
      </h2>

      <h3>
        {decision === "Bat"
          ? `${tossWinner} choose to bat first`
          : `${tossWinner} choose to bowl first`}
      </h3>

      <hr />

      {/* SETTINGS */}
      <input className="inputbox"
        type="number"
        placeholder="Enter Overs"
        value={maxOvers}
        disabled={settingsLocked}
        onChange={(e) =>
          setMaxOvers(e.target.value)
        }
      />   max overs

      <br />
      <br />

      <input className="inputbox"
        type="number"
        placeholder="Enter Wickets"
        value={maxWickets}
        disabled={settingsLocked}
        onChange={(e) =>
          setMaxWickets(e.target.value)
        }
      />   wickets

      <br />
      <br />

      {!settingsLocked && (
        <button className="start-scoring" onClick={startScoring}>
          Start Scoring
        </button>
      )}

      <hr />

      {/* FIRST INNINGS */}
      {firstInningsData && (
        <div>
          <h2>First Innings</h2>

          <h3>
            {firstInningsData.battingTeam}
          </h3>

          <h2>
            {firstInningsData.score}/
            {firstInningsData.wickets}
          </h2>

          <h3>
            {firstInningsData.overs}.
            {firstInningsData.balls}/
            {maxOvers}
          </h3>

          <h3>Overs History</h3>

          {firstInningsData.oversData.map(
            (over, index) => (
              <p key={index}>
                Over {index + 1}:{" "}
                {over.join("  ")}
              </p>
            )
          )}

          <hr />
        </div>
      )}

      {/* CURRENT INNINGS */}
      <h2>
        Innings {innings}
      </h2>

      <h3>
        {battingTeam} Batting
      </h3>

      {target && (
        <h2>
          Target: {target}
        </h2>
      )}

      <h1>
        {score}/{wickets}
      </h1>

      <h2>
        {overs}.{balls}/{maxOvers}
      </h2>

      {/* BUTTONS */}
      <div>
        <button className="zero" onClick={() => handleRun(0)}>
          0
        </button>

        <button className="one" onClick={() => handleRun(1)}>
          1
        </button>

        <button className="two" onClick={() => handleRun(2)}>
          2
        </button>

        <button className="three" onClick={() => handleRun(3)}>
          3
        </button>

        <button className="four" onClick={() => handleRun(4)}>
          4
        </button>

        <button className="six" onClick={() => handleRun(6)}>
          6
        </button>

        <button className="wicket" onClick={handleWicket}>
          W
        </button>

        <button className="wide" onClick={handleWide}>
          WD
        </button>

        <button className="noball" onClick={handleNoBall}>
          NB
        </button>
      </div>

      {/* CURRENT OVER */}
      <h2 className="completed-overs">Current Over</h2>

      <h3>
        {currentOver.join("  ,  ")}
      </h3>

      {/* COMPLETED OVERS */}
      <h2 className="completed-overs">Completed Overs</h2>

      {allOvers.map((over, index) => (
        <p key={index}>
          Over {index + 1}:{"  "}
          {over.join("  ,  ")}
        </p>
      ))}

      {/* MATCH RESULT */}
      {matchEnded && (
        <div>
          <hr />

          <h1>
            🏆 {winner} Won The Match
          </h1>
        </div>
      )}
    </div>
  );
}