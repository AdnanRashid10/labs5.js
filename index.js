function gameObject() {
  return {
    home: {
      teamName: "Brooklyn Nets",
      colors: ["Black", "White"],
      players: [
        {
          name: "Alan Anderson",
          number: 0,
          points: 22,
          rebounds: 12,
          assists: 12,
          steals: 3,
          blocks: 1,
          slamDunks: 1,
        },
        {
          name: "Reggie Evans",
          number: 30,
          points: 12,
          rebounds: 12,
          assists: 12,
          steals: 12,
          blocks: 12,
          slamDunks: 7,
        },
      ],
    },
    away: {
      teamName: "Charlotte Hornets",
      colors: ["Turquoise", "Purple"],
      players: [
        {
          name: "Jeff Adrien",
          number: 4,
          points: 10,
          rebounds: 1,
          assists: 1,
          steals: 2,
          blocks: 7,
          slamDunks: 2,
        },
        {
          name: "Bismack Biyombo",
          number: 0,
          points: 12,
          rebounds: 4,
          assists: 7,
          steals: 7,
          blocks: 15,
          slamDunks: 10,
        },
      ],
    },
  };
}

function numPointsScored(playerName) {
  const game = gameObject();

  for (const team of Object.values(game)) {
    for (const player of team.players) {
      if (player.name === playerName) {
        return player.points;
      }
    }
  }
}

function teamColors(teamName) {
  const game = gameObject();

  for (const team of Object.values(game)) {
    if (team.teamName === teamName) {
      return team.colors;
    }
  }
}

function teamNames() {
  const game = gameObject();
  return Object.values(game).map((team) => team.teamName);
}

function playerNumbers(teamName) {
  const game = gameObject();

  for (const team of Object.values(game)) {
    if (team.teamName === teamName) {
      return team.players.map((player) => player.number);
    }
  }
}

function playerStats(playerName) {
  const game = gameObject();

  for (const team of Object.values(game)) {
    for (const player of team.players) {
      if (player.name === playerName) {
        return player;
      }
    }
  }
}

function biggestScoringPlayer() {
  const game = gameObject();
  let max = 0;
  let topPlayer = "";

  for (const team of Object.values(game)) {
    for (const player of team.players) {
      if (player.points > max) {
        max = player.points;
        topPlayer = player.name;
      }
    }
  }

  return topPlayer;
}

module.exports = {
  gameObject,
  numPointsScored,
  teamColors,
  teamNames,
  playerNumbers,
  playerStats,
  biggestScoringPlayer,
};
