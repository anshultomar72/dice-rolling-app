import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faDiceOne,
  faDiceTwo,
  faDiceThree,
  faDiceFour,
  faDiceFive,
  faDiceSix,
} from "@fortawesome/free-solid-svg-icons";

function Die({ value, rolling }) {
  const diceIcons = {
    1: faDiceOne,
    2: faDiceTwo,
    3: faDiceThree,
    4: faDiceFour,
    5: faDiceFive,
    6: faDiceSix,
  };
  return (
    <div className={`die ${rolling ? "shake" : ""}`}>
      <FontAwesomeIcon icon={diceIcons[value]} />
    </div>
  );
}

export default Die;
