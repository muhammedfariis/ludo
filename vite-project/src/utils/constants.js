export const PLAYER_COLORS = {
  RED: "red",
  GREEN: "green",
  YELLOW: "yellow",
  BLUE: "blue",
};

export const PLAYER_COLORS_HEX = {
  red: "#ef4444",
  green: "#10b981",
  yellow: "#f59e0b",
  blue: "#3b82f6",
};

export const PLAYER_NAMES = {
  red: "Red Commander",
  green: "Green Strategist",
  yellow: "Yellow Monarch",
  blue: "Blue Admiral",
};



// 15x15 board coordinates
export const BOARD_POSITIONS = {

  // HOME BASE
  homePositions: {
    red: [
      { row: 1, col: 1 }, { row: 1, col: 2 },
      { row: 2, col: 1 }, { row: 2, col: 2 }
    ],

    green: [
      { row: 1, col: 12 }, { row: 1, col: 13 },
      { row: 2, col: 12 }, { row: 2, col: 13 }
    ],

    yellow: [
      { row: 12, col: 12 }, { row: 12, col: 13 },
      { row: 13, col: 12 }, { row: 13, col: 13 }
    ],

    blue: [
      { row: 12, col: 1 }, { row: 12, col: 2 },
      { row: 13, col: 1 }, { row: 13, col: 2 }
    ]
  },



  // START POSITIONS
  startPositions: {
    red: { row: 6, col: 1 },
    green: { row: 1, col: 8 },
    yellow: { row: 8, col: 13 },
    blue: { row: 13, col: 6 }
  },



  // SAFE ZONES
  safeZones: [
    [6,2], [2,6], [8,12], [12,8],
    [6,1], [1,8], [8,13], [13,6]
  ],



  // MAIN BOARD PATH (52 tiles)
  mainPath: [

    [6,1],[6,2],[6,3],[6,4],[6,5],
    [5,6],[4,6],[3,6],[2,6],[1,6],[0,6],
    [0,7],[0,8],

    [1,8],[2,8],[3,8],[4,8],[5,8],
    [6,9],[6,10],[6,11],[6,12],[6,13],
    [7,13],[8,13],

    [8,12],[8,11],[8,10],[8,9],
    [9,8],[10,8],[11,8],[12,8],[13,8],[14,8],
    [14,7],[14,6],

    [13,6],[12,6],[11,6],[10,6],[9,6],
    [8,5],[8,4],[8,3],[8,2],[8,1],
    [7,1]

  ],



  // PLAYER START INDEX ON MAIN PATH
  startIndex: {
    red: 0,
    green: 13,
    yellow: 26,
    blue: 39
  },



  // HOME RUN PATH
  homeRun: {

    red: [
      [6,2],[6,3],[6,4],[6,5],[6,6]
    ],

    green: [
      [2,8],[3,8],[4,8],[5,8],[6,8]
    ],

    yellow: [
      [8,12],[8,11],[8,10],[8,9],[8,8]
    ],

    blue: [
      [12,6],[11,6],[10,6],[9,6],[8,6]
    ]

  }

};



export const INITIAL_GAME_STATE = {
  players: {},
  currentTurn: null,
  diceValue: 0,
  gameStarted: false,
  winner: null,
  gameMode: 2,
  hasRolled: false,
  extraTurn: false,
  moveHistory: [],
  isProcessing: false,
};