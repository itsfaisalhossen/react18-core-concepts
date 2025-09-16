import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);

  const handleSingle = () => {
    const updateRuns = runs + 1;
    setRuns(updateRuns);
  };

  const handleSix = () => {
    const updateRuns = runs + 6;
    const updatedSixs = sixes + 1;
    setSixes(updatedSixs);
    setRuns(updateRuns);
  };

  const handleFour = () => {
    const updateRuns = runs + 4;
    setRuns(updateRuns);
  };
  return (
    <div>
      <h3>Player: Batsman BD</h3>
      {<p>Six:{sixes}</p>}
      {runs > 50 && <p>Your score: 50</p>}
      <h2>Score: {runs}</h2>
      <button onClick={handleSingle}>Signle</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
      <br />
      <br />
    </div>
  );
}
