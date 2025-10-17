function calculateAverage(scores) {
  return scores.length > 0 ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 0;
}

function getActivePlayersWithAverage(players) {
  const activePlayers = [];

  for (let player of players) {
    player.isActive ? activePlayers.push({
      name: player.name,
      avg: calculateAverage(player.levelScores)
    }) : null;
  }

  return activePlayers;
}

function sortPlayersByAverage(playersWithAverage) {
  return playersWithAverage.sort((a, b) => b.avg - a.avg);
}

function evaluatePlayers(players) {
  const activePlayers = getActivePlayersWithAverage(players);
  const sortedPlayers = sortPlayersByAverage(activePlayers);
  sortedPlayers.forEach((player, index) => player.rank = index + 1);

  const finalRanking = players.map(player => {
    const found = sortedPlayers.find(p => p.name === player.name);
    return {
      name: player.name,
      rank: found ? found.rank : null,
      avg: found ? found.avg : null,
      active: player.isActive
    };
  });

  return finalRanking;
}
const players = [
  { name: "Alice", isActive: true, levelScores: [50, 60, 80] },
  { name: "Bob", isActive: false, levelScores: [90, 95, 100] },
  { name: "Charlie", isActive: true, levelScores: [100] },
  { name: "Dylan", isActive: true, levelScores: [] },
];

console.log(evaluatePlayers(players));