import { useEffect, useState } from "react";

export default function Players() {
  const [players, setPlayers] = useState([]);
  console.log(players);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users`).then((res) =>
      res.json().then((data) => setPlayers(data))
    );
  }, []);
  return (
    <div className="card">
      <h3>Players {players.length}</h3>
      <ol>
        {players.map((player) => (
          <li className="card" key={player.id}>
            {player.name}
            <br />
            {player.email}
          </li>
        ))}
      </ol>
    </div>
  );
}
