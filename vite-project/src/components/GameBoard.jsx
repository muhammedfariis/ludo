import React from "react";
import { Star, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

const GameBoard = ({ gameState, onCoinClick, currentPlayer }) => {

  // GET COINS ON CELL
  const getCoinsAt = (row, col) => {
    const coinsFound = [];

    Object.values(gameState).forEach((player) => {
      player.coins.forEach((coin) => {

        if (
          !coin.finished &&
          Array.isArray(coin.position) &&
          coin.position[0] === row &&
          coin.position[1] === col
        ) {
          coinsFound.push(coin);
        }

      });
    });

    return coinsFound;
  };

  const getCellData = (row, col) => {

    // HOME BASES
    if (row < 6 && col < 6) return { type: "home-base", color: "red" };
    if (row < 6 && col > 8) return { type: "home-base", color: "green" };
    if (row > 8 && col < 6) return { type: "home-base", color: "blue" };
    if (row > 8 && col > 8) return { type: "home-base", color: "yellow" };

    // HOME RUN PATH
    if (col === 7 && row >= 1 && row <= 5) return { bg: "bg-green-600" };
    if (row === 7 && col >= 9 && col <= 13) return { bg: "bg-yellow-400" };
    if (col === 7 && row >= 9 && row <= 13) return { bg: "bg-blue-600" };
    if (row === 7 && col >= 1 && col <= 5) return { bg: "bg-red-600" };

    // START CELLS
    if (row === 6 && col === 1)
      return { bg: "bg-red-600", icon: <ChevronRight className="text-white/40 w-6 h-6" /> };

    if (row === 1 && col === 8)
      return { bg: "bg-green-600", icon: <ChevronDown className="text-white/40 w-6 h-6" /> };

    if (row === 8 && col === 13)
      return { bg: "bg-yellow-400", icon: <ChevronLeft className="text-white/40 w-6 h-6" /> };

    if (row === 13 && col === 6)
      return { bg: "bg-blue-600", icon: <ChevronUp className="text-white/40 w-6 h-6" /> };

    // SAFE STARS
    const starPositions = [
      [6, 2],
      [2, 6],
      [8, 12],
      [12, 8],
      [6, 1],
      [1, 8],
      [8, 13],
      [13, 6],
    ];

    if (starPositions.some(([r, c]) => r === row && c === col)) {
      return {
        bg: "bg-white",
        icon: <Star className="text-gray-300 w-5 h-5 fill-current" />,
      };
    }

    // CENTER
    if (row >= 6 && row <= 8 && col >= 6 && col <= 8) return { type: "center" };

    return { bg: "bg-white" };
  };

  const getPinStyle = (color) => {
    const styles = {
      red: "text-red-600 fill-red-500",
      green: "text-green-600 fill-green-500",
      blue: "text-blue-600 fill-blue-500",
      yellow: "text-yellow-500 fill-yellow-400",
    };

    return styles[color] || "";
  };

  return (
    <div className="flex justify-center items-center p-4">
      <div className="grid grid-cols-15 grid-rows-15 border-[4px] border-slate-800 bg-white shadow-2xl w-[600px] h-[600px] relative">

        {Array.from({ length: 15 }).map((_, row) =>
          Array.from({ length: 15 }).map((_, col) => {

            const cell = getCellData(row, col);
            const coinsHere = getCoinsAt(row, col);

            // HOME BASE
            if (cell.type === "home-base") {

              const isAnchor =
                (row === 0 || row === 9) && (col === 0 || col === 9);

              if (!isAnchor) return null;

              const player = gameState[cell.color];

              return (
                <div
                  key={`base-${row}-${col}`}
                  className={`col-span-6 row-span-6 ${
                    cell.color === "red"
                      ? "bg-red-600"
                      : cell.color === "green"
                      ? "bg-green-600"
                      : cell.color === "blue"
                      ? "bg-blue-600"
                      : "bg-yellow-400"
                  } p-6 border border-black`}
                >
                  <div className="w-full h-full bg-white rounded-2xl border-2 border-black flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-4">

                      {player?.coins.map((coin, i) => (
                        <button
                          key={i}
                          onClick={() => onCoinClick(cell.color, i)}
                          className={`w-12 h-12 rounded-full flex items-center justify-center relative transition-transform hover:scale-110 active:scale-95 ${
                            coin.position !== "home"
                              ? "opacity-0 scale-0"
                              : "opacity-100"
                          }`}
                        >
                          <MapPin
                            className={`w-10 h-10 ${getPinStyle(
                              cell.color
                            )} z-10 drop-shadow-lg`}
                          />
                        </button>
                      ))}

                    </div>
                  </div>
                </div>
              );
            }

            // CENTER
            if (cell.type === "center") {

              if (row === 6 && col === 6) {
                return (
                  <div
                    key="center"
                    className="col-span-3 row-span-3 relative border border-black"
                  >
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <polygon points="0,0 100,0 50,50" className="fill-green-600" />
                      <polygon points="100,0 100,100 50,50" className="fill-yellow-400" />
                      <polygon points="100,100 0,100 50,50" className="fill-blue-600" />
                      <polygon points="0,100 0,0 50,50" className="fill-red-600" />
                    </svg>
                  </div>
                );
              }

              return null;
            }

            // NORMAL CELL
            return (
              <div
                key={`${row}-${col}`}
                className={`border-[0.5px] border-slate-300 flex items-center justify-center relative ${cell.bg}`}
              >
                {cell.icon}

                {coinsHere.map((coin, idx) => (
                  <button
                    key={`${coin.color}-${coin.id}`}
                    onClick={() => onCoinClick(coin.color, coin.id)}
                    className={`absolute z-20 transition-all duration-300 transform ${
                      coin.color === currentPlayer
                        ? "scale-125 cursor-pointer hover:-translate-y-1"
                        : "scale-100"
                    }`}
                  >
                    <MapPin
                      className={`w-8 h-8 ${getPinStyle(
                        coin.color
                      )} drop-shadow-md`}
                    />
                  </button>
                ))}

              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default GameBoard;