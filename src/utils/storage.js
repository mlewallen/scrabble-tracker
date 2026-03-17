export const saveGame = (game) => {
  localStorage.setItem('scrabble_current_game', JSON.stringify(game));
};

export const loadGame = () => {
  const data = localStorage.getItem('scrabble_current_game');
  return data ? JSON.parse(data) : null;
};

export const saveHistory = (history) => {
  localStorage.setItem('scrabble_history', JSON.stringify(history));
};

export const loadHistory = () => {
  const data = localStorage.getItem('scrabble_history');
  return data ? JSON.parse(data) : [];
};

export const clearCurrentGame = () => {
  localStorage.removeItem('scrabble_current_game');
};
