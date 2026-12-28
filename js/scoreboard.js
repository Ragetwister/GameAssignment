

const API_URL = "https://script.google.com/macros/s/" +
  "AKfycbzxfEKoIwmdAuN5RjSJU4zKCvVlsEoNSyZslET19H0LDYM3atgEI54QhB-uJYlQ6C5fzw/exec";

async function submitScore(name, score) {
  const playerData = {
    name: name,
    score: score
  };
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify(playerData)
    });
    if (!response.ok) {
      throw new Error("Could not submit score.");
    }
    const data = await response.json();
    console.log(data.message);
    return data.success === true;
  } catch (error) {
    console.error(error.message);
    return false;
  }
}

async function getScoreboard() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Could not retrieve scores.");
    }
    const scores = await response.json();
// Sort from highest to lowest.
    scores.sort((a, b) => b.score - a.score);
    console.log(scores);
    return scores;
  } catch (error) {
    console.error(error.message);
    return null;
  }
}


getScoreboard();
