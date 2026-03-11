import { BOARD_POSITIONS } from "./constants";

const { mainPath, startIndex, homeRun, safeZones } = BOARD_POSITIONS;


// 🎲 RANDOM DICE
export const getRandomDiceValue = () => {
  return Math.floor(Math.random() * 6) + 1;
};


// 🛡 SAFE ZONE CHECK
export const isSafeZone = (row, col) => {
  return safeZones.some(([r, c]) => r === row && c === col);
};


// 🚦 CAN MOVE COIN
export const canMoveCoin = (coin, diceValue, color) => {

  if (!coin) return false;

  if (coin.finished) return false;

  // coin in home
  if (coin.position === "home") {
    return diceValue === 6;
  }

  // coin in home run
  if (coin.homeIndex >= 0) {

    const newHomeIndex = coin.homeIndex + diceValue;

    if (newHomeIndex > homeRun[color].length) {
      return false;
    }
  }

  return true;
};



// 🎮 MOVE COIN (REAL LUDO)
export const moveCoin = (coin, diceValue, color, players) => {

  if (!coin) {
    return {
      updatedCoin: coin,
      killedOpponent: false,
      updatedPlayers: players
    };
  }

  let updatedCoin = { ...coin };
  let updatedPlayers = { ...players };
  let killedOpponent = false;

  // 🏠 COIN IN HOME
  if (coin.position === "home") {

    if (diceValue !== 6) {
      return { updatedCoin: coin, killedOpponent, updatedPlayers };
    }

    const start = startIndex[color];

    updatedCoin = {
      ...coin,
      position: mainPath[start],
      pathIndex: start,
      homeIndex: -1
    };

  }

  // 🛣 MAIN PATH
  else if (coin.homeIndex === -1) {

    let newIndex = coin.pathIndex + diceValue;

    // enter home run
    const entryPoint = startIndex[color] + mainPath.length;

    if (coin.pathIndex < entryPoint && newIndex >= entryPoint) {

      let homeEnter = newIndex - entryPoint;

      if (homeEnter >= homeRun[color].length) {
        return { updatedCoin: coin, killedOpponent, updatedPlayers };
      }

      updatedCoin = {
        ...coin,
        homeIndex: homeEnter,
        position: homeRun[color][homeEnter]
      };

    } else {

      if (newIndex >= mainPath.length) {
        newIndex = newIndex % mainPath.length;
      }

      updatedCoin = {
        ...coin,
        pathIndex: newIndex,
        position: mainPath[newIndex]
      };
    }

  }

  // 🏁 HOME RUN
  else {

    let newHomeIndex = coin.homeIndex + diceValue;

    if (newHomeIndex > homeRun[color].length) {
      return { updatedCoin: coin, killedOpponent, updatedPlayers };
    }

    if (newHomeIndex === homeRun[color].length) {

      updatedCoin = {
        ...coin,
        finished: true,
        position: "finished"
      };

    } else {

      updatedCoin = {
        ...coin,
        homeIndex: newHomeIndex,
        position: homeRun[color][newHomeIndex]
      };
    }
  }


  // ⚔️ CHECK KILL
  if (Array.isArray(updatedCoin.position)) {

    const [row, col] = updatedCoin.position;

    if (!isSafeZone(row, col)) {

      Object.keys(players).forEach((playerColor) => {

        if (playerColor === color) return;

        updatedPlayers[playerColor].coins =
          players[playerColor].coins.map((enemyCoin) => {

            if (
              Array.isArray(enemyCoin.position) &&
              enemyCoin.position[0] === row &&
              enemyCoin.position[1] === col
            ) {

              killedOpponent = true;

              return {
                ...enemyCoin,
                position: "home",
                pathIndex: -1,
                homeIndex: -1,
                finished: false
              };
            }

            return enemyCoin;
          });

      });

    }

  }

  return {
    updatedCoin,
    killedOpponent,
    updatedPlayers
  };

};


// 🏆 CHECK WINNER
export const checkWinner = (player) => {

  if (!player || !Array.isArray(player.coins)) {
    return false;
  }

  const finishedCoins = player.coins.filter(
    (coin) => coin.finished === true
  );

  return finishedCoins.length === 4;
};


// 🎯 GET VALID MOVES
export const getValidMoves = (player, diceValue) => {

  if (!player || !player.coins) return [];

  const valid = [];

  player.coins.forEach((coin, index) => {

    if (canMoveCoin(coin, diceValue, player.color)) {
      valid.push({ coin, index });
    }

  });

  return valid;
};