import { useState, useCallback } from "react";
import { INITIAL_GAME_STATE, PLAYER_NAMES } from "../utils/constants";
import {
  getRandomDiceValue,
  moveCoin,
  checkWinner,
  canMoveCoin,
  getValidMoves,
} from "../utils/gameHelpers";

export const useGameLogic = () => {
  const [gameState, setGameState] = useState(INITIAL_GAME_STATE);
  const [showConfetti, setShowConfetti] = useState(false);

  // ---------------- INITIALIZE PLAYERS ----------------

  const initializePlayers = (selectedColors) => {
    const allColors = ["red", "green", "yellow", "blue"];
    const players = {};

    const humanCount = selectedColors.length;

    allColors.forEach((color, index) => {
      const isHuman = index < humanCount;

      players[color] = {
        name: isHuman ? PLAYER_NAMES[color] : `AI ${PLAYER_NAMES[color]}`,
        color,
        isHuman,
        coins: Array(4)
          .fill(null)
          .map((_, i) => ({
            id: i,
            color,
            position: "home",
            pathIndex: -1,
            finished: false,
          })),
      };
    });

    setGameState({
      ...INITIAL_GAME_STATE,
      players,
      currentTurn: allColors[0],
      gameStarted: true,
      hasRolled: false,
      diceValue: 0,
      extraTurn: false,
      moveHistory: [],
    });
  };

  // ---------------- SWITCH PLAYER ----------------

  const switchToNextPlayer = (state) => {
    const colors = ["red", "green", "yellow", "blue"];
    const currentIndex = colors.indexOf(state.currentTurn);

    let nextIndex = (currentIndex + 1) % 4;
    let attempts = 0;

    while (attempts < 4) {
      const nextPlayer = state.players?.[colors[nextIndex]];

      if (nextPlayer && !nextPlayer.coins.every((c) => c.finished)) {
        break;
      }

      nextIndex = (nextIndex + 1) % 4;
      attempts++;
    }

    return {
      ...state,
      currentTurn: colors[nextIndex],
      hasRolled: false,
      diceValue: 0,
      extraTurn: false,
    };
  };

  // ---------------- ROLL DICE ----------------

  const rollDice = useCallback(() => {
    setGameState((prev) => {
      if (!prev.gameStarted || prev.hasRolled || prev.winner) return prev;

      return {
        ...prev,
        hasRolled: true,
      };
    });

    const value = getRandomDiceValue();

    setTimeout(() => {
      setGameState((prev) => {
        const currentPlayer = prev.players?.[prev.currentTurn];
        if (!currentPlayer) return prev;

        const canMove = currentPlayer.coins.some((coin) =>
          canMoveCoin(coin, value, currentPlayer.color)
        );

        const newState = {
          ...prev,
          diceValue: value,
        };

        if (!canMove) {
          setTimeout(() => {
            setGameState(switchToNextPlayer);
          }, 1200);
        }

        // ---------------- AI AUTO PLAY ----------------

        if (!currentPlayer.isHuman) {
          setTimeout(() => {
            setGameState((state) => {
              const player = state.players[state.currentTurn];

              const validMoves = getValidMoves(
                player,
                value,
                state.players
              );

              if (validMoves.length > 0) {
                const move =
                  validMoves[Math.floor(Math.random() * validMoves.length)];

                return makeAIMove(state, move.index, value);
              }

              return switchToNextPlayer(state);
            });
          }, 1200);
        }

        return newState;
      });
    }, 800);
  }, []);

  // ---------------- AI MOVE ----------------

  const makeAIMove = (state, coinIndex, diceValue) => {
    const player = state.players[state.currentTurn];
    const coin = player.coins[coinIndex];

    const { updatedCoin, killedOpponent, updatedPlayers } = moveCoin(
      coin,
      diceValue,
      player.color,
      state.players
    );

    const finalPlayers = {
      ...updatedPlayers,
      [player.color]: {
        ...player,
        coins: player.coins.map((c, i) =>
          i === coinIndex ? updatedCoin : c
        ),
      },
    };

    const winner = checkWinner(finalPlayers);

    const extraTurn =
      diceValue === 6 || killedOpponent || updatedCoin.finished;

    const newState = {
      ...state,
      players: finalPlayers,
      winner,
      hasRolled: false,
      diceValue: 0,
      extraTurn,
      moveHistory: [
        ...(state.moveHistory || []),
        {
          player: player.color,
          coin: coinIndex,
          from: coin.position,
          to: updatedCoin.position,
          dice: diceValue,
          killed: killedOpponent,
        },
      ],
    };

    if (!winner) {
      if (extraTurn) {
        setTimeout(() => {
          rollDice();
        }, 1200);
      } else {
        setTimeout(() => {
          setGameState(switchToNextPlayer);
        }, 1200);
      }
    }

    return newState;
  };

  // ---------------- HUMAN MOVE ----------------

  const moveCoinByIndex = useCallback((playerColor, coinIndex) => {
    setGameState((prev) => {
      const player = prev.players[playerColor];

      if (!player) return prev;
      if (!player.isHuman) return prev;
      if (!prev.hasRolled || prev.diceValue === 0 || prev.winner) return prev;
      if (playerColor !== prev.currentTurn) return prev;

      const coin = player.coins[coinIndex];

      if (!canMoveCoin(coin, prev.diceValue, playerColor)) return prev;

      const { updatedCoin, killedOpponent, updatedPlayers } = moveCoin(
        coin,
        prev.diceValue,
        playerColor,
        prev.players
      );

      const finalPlayers = {
        ...updatedPlayers,
        [playerColor]: {
          ...player,
          coins: player.coins.map((c, i) =>
            i === coinIndex ? updatedCoin : c
          ),
        },
      };

      const winner = checkWinner(finalPlayers);

      if (winner) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }

      const extraTurn =
        prev.diceValue === 6 || killedOpponent || updatedCoin.finished;

      const newState = {
        ...prev,
        players: finalPlayers,
        winner,
        hasRolled: false,
        diceValue: 0,
        extraTurn,
        moveHistory: [
          ...(prev.moveHistory || []),
          {
            player: playerColor,
            coin: coinIndex,
            from: coin.position,
            to: updatedCoin.position,
            dice: prev.diceValue,
            killed: killedOpponent,
          },
        ],
      };

      if (!winner) {
        if (extraTurn) {
          setTimeout(() => {
            setGameState((s) => ({
              ...s,
              hasRolled: false,
            }));
          }, 1000);
        } else {
          setTimeout(() => {
            setGameState(switchToNextPlayer);
          }, 1200);
        }
      }

      return newState;
    });
  }, []);

  return {
    gameState,
    showConfetti,
    rollDice,
    moveCoinByIndex,
    initializePlayers,
    setGameState,
  };
};