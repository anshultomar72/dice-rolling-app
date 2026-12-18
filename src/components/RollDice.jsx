import Die from "./Die";
import { useState } from "react";

function RollDice() {
  let [die1, setDie1] = useState(1);
  let [die2, setDie2] = useState(1);

  let [rolling, setRolling] = useState(false);

  function rollDice() {
    if (rolling) return;

    setRolling(true);

    setTimeout(() => {
      const random1 = Math.floor(Math.random() * 6) + 1;
      const random2 = Math.floor(Math.random() * 6) + 1;

      setDie1(random1);
      setDie2(random2);

      setRolling(false);
    }, 600);
  }
  return (
    <div className="container">
      <div className="dice-container">
        <Die value={die1} rolling={rolling} />
        <Die value={die2} rolling={rolling} />
      </div>
      <button onClick={rollDice}>Roll Dice!</button>
    </div>
  );
}

export default RollDice;
