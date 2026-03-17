import { useState, useEffect, useCallback } from 'react';
import { saveGame, loadGame, saveHistory, loadHistory } from '../utils/storage';

export const useGame = () => {
  const [game, setGame] = useState(null);
  const [history, setHistory] = useState([]);

  // Initialize
  useEffect(() => {
    const savedGame = loadGame();
    const savedHistory = loadHistory();
    if (savedGame) {
      setGame({
        ...savedGame,
        players: savedGame.players || [],
        rounds: savedGame.rounds || []
      });
    }
    if (savedHistory) setHistory(Array.isArray(savedHistory) ? savedHistory : []);

  }, []);

  // Persist game
  useEffect(() => {
    if (game) {
      saveGame(game);
    }
  }, [game]);

  // Persist history
  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const startNewGame = useCallback((playerNames) => {
    const newGame = {
      id: `game_${Date.now()}`,
      status: 'in_progress',
      createdAt: new Date().toISOString(),
      players: playerNames.map((name, index) => ({
        id: `p_${index + 1}`,
        name,
        totalScore: 0
      })),
      rounds: [],
      currentTurnPlayerId: 'p_1'
    };
    setGame(newGame);
  }, []);

  const addScore = useCallback((score) => {
    if (!game) return;

    setGame(prev => {
      const currentPlayerIndex = prev.players.findIndex(p => p.id === prev.currentTurnPlayerId);
      
      const updatedPlayers = prev.players.map((p, idx) => 
        idx === currentPlayerIndex 
          ? { ...p, totalScore: p.totalScore + score } 
          : p
      );

      // Update rounds
      const roundIndex = prev.rounds.findIndex(r => r.scores[prev.currentTurnPlayerId] === undefined);
      let updatedRounds = [...prev.rounds];
      
      if (roundIndex === -1) {
        // Start new round
        updatedRounds.push({
          roundNumber: prev.rounds.length + 1,
          scores: { [prev.currentTurnPlayerId]: score }
        });
      } else {
        // Update existing round (purely)
        updatedRounds[roundIndex] = {
          ...updatedRounds[roundIndex],
          scores: {
            ...updatedRounds[roundIndex].scores,
            [prev.currentTurnPlayerId]: score
          }
        };
      }


      // Next turn
      const nextPlayerIndex = (currentPlayerIndex + 1) % prev.players.length;
      const nextPlayerId = prev.players[nextPlayerIndex].id;

      return {
        ...prev,
        players: updatedPlayers,
        rounds: updatedRounds,
        currentTurnPlayerId: nextPlayerId
      };
    });
  }, [game]);

  const finishGame = useCallback(() => {
    if (!game) return;
    const completedGame = { ...game, status: 'completed', finishedAt: new Date().toISOString() };
    setHistory(prev => [...prev, completedGame]);
    setGame(null);
    localStorage.removeItem('scrabble_current_game');
  }, [game]);

  const cancelGame = useCallback(() => {
    setGame(null);
    localStorage.removeItem('scrabble_current_game');
  }, []);

  return {
    game,
    history,
    startNewGame,
    addScore,
    finishGame,
    cancelGame
  };
};
