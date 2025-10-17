function calculateTotalScoresAboveThreshold(scores, threshold) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    scores[i] >= threshold ? (total += scores[i]) : null;
  }
  return total;
}

function sortUsersByTotalScore(usersWithTotal) {
  return usersWithTotal.sort((a, b) => b.total - a.total);
}

function findTopUser(users, scoreThreshold) {
  const usersWithTotal = [];

  for (let i = 0; i < users.length; i++) {
    const user = users[i];
    const totalScore = calculateTotalScoresAboveThreshold(user.scores, scoreThreshold);
    totalScore > 0 ? usersWithTotal.push({ name: user.name, total: totalScore }) : null;
  }
  const sortedUsers = sortUsersByTotalScore(usersWithTotal);

  const topUserName = sortedUsers[0] ? sortedUsers[0].name : null;

  return { topUserName, sortedUsers };
}