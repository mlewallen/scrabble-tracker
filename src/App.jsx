import { useState, useEffect } from 'react';
import { useGame } from './hooks/useGame';
import { Trophy, Plus, ChevronRight, X, RotateCcw, Home, Sun, Moon } from 'lucide-react';

function App() {
  const { game, history, startNewGame, addScore, finishGame, cancelGame } = useGame();
  const [view, setView] = useState('menu'); // 'menu', 'setup', 'game', 'history'
  const [newPlayerName, setNewPlayerName] = useState('');
  const [tempPlayers, setTempPlayers] = useState([]);
  const [turnScore, setTurnScore] = useState('');
  const [theme, setTheme] = useState(() => localStorage.getItem('scrabble_theme') || 'dark');

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('scrabble_theme', theme);
  }, [theme]);

  // Auto-resume active game
  useEffect(() => {
    if (game && view === 'menu') {
      setView('game');
    }
  }, [game, view]);

  const handleStartSetup = () => {
    setTempPlayers([]);
    setView('setup');
  };

  const addTempPlayer = () => {
    if (newPlayerName.trim() && !tempPlayers.includes(newPlayerName.trim())) {
      setTempPlayers([...tempPlayers, newPlayerName.trim()]);
      setNewPlayerName('');
    }
  };

  const handleBeginGame = () => {
    if (tempPlayers.length >= 2) {
      startNewGame(tempPlayers);
      setView('game');
    }
  };

  const handleSubmitScore = (e) => {
    e.preventDefault();
    const score = parseInt(turnScore);
    if (!isNaN(score)) {
      addScore(score);
      setTurnScore('');
    }
  };

  const handleFinishGame = () => {
    finishGame();
    setView('history');
  };

  const calculateLeaderboard = () => {
    const wins = {};
    if (!history) return [];
    history.forEach(g => {
      if (!g.players || g.players.length === 0) return;
      const winner = g.players.reduce((prev, curr) => (prev.totalScore > curr.totalScore) ? prev : curr);
      wins[winner.name] = (wins[winner.name] || 0) + 1;
    });
    return Object.entries(wins).sort((a, b) => b[1] - a[1]);
  };

  return (
    <div className="App fade-in">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Scrabble Tracker</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="btn-ghost" style={{ padding: '0.5rem' }}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          {view !== 'menu' && (
            <button onClick={() => setView('menu')} className="btn-ghost" style={{ padding: '0.5rem' }}>
              <Home size={20} />
            </button>
          )}
        </div>
      </header>

      {view === 'menu' && (
        <div className="glass fade-in">
          <h2 style={{ fontSize: '1.2rem' }}>Welcome Back</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Track your family Scrabble sessions with ease.</p>
          
          <button onClick={handleStartSetup} className="btn-primary" style={{ width: '100%', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Plus size={20} /> Start New Game
          </button>

          <button onClick={() => setView('history')} className="btn-ghost" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Trophy size={20} /> View Leaderboard
          </button>

          {game && (
            <button onClick={() => setView('game')} className="btn-primary" style={{ width: '100%', marginTop: '1rem', background: 'var(--accent-green)' }}>
              Continue Active Game
            </button>
          )}
        </div>
      )}

      {view === 'setup' && (
        <div className="glass fade-in">
          <h2>Game Setup</h2>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Add Players (Min 2)</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                value={newPlayerName} 
                onChange={(e) => setNewPlayerName(e.target.value)} 
                className="input-field" 
                placeholder="Name"
                onKeyPress={(e) => e.key === 'Enter' && addTempPlayer()}
              />
              <button onClick={addTempPlayer} className="btn-primary" style={{ height: '42px', padding: '0 1rem' }}><Plus size={20} /></button>
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            {tempPlayers.map((p, i) => (
              <div key={i} className="leaderboard-row" style={{ padding: '0.5rem' }}>
                <span>{p}</span>
                <button onClick={() => setTempPlayers(tempPlayers.filter((_, idx) => idx !== i))} style={{ color: 'var(--text-muted)', background: 'none' }}><X size={16} /></button>
              </div>
            ))}
          </div>

          <button 
            disabled={tempPlayers.length < 2} 
            onClick={handleBeginGame} 
            className="btn-primary" 
            style={{ width: '100%', opacity: tempPlayers.length < 2 ? 0.5 : 1 }}
          >
            Start Game
          </button>
        </div>
      )}

      {view === 'game' && game && (
        <div className="fade-in">
          <div className="glass" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ margin: 0 }}>Round {Math.floor((game.rounds?.length || 0) / (game.players?.length || 1)) + 1}</h2>
              <button onClick={cancelGame} className="btn-ghost" style={{ color: '#ef4444' }}><RotateCcw size={16} /></button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
              {game.players?.map(p => (
                <div 
                  key={p.id} 
                  className={`glass ${game.currentTurnPlayerId === p.id ? 'active-turn' : ''}`} 
                  style={{ 
                    padding: '1rem', 
                    textAlign: 'center', 
                    background: game.currentTurnPlayerId === p.id ? 'var(--score-badge-bg)' : 'var(--card-bg)' 
                  }}
                >
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{p.name}</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{p.totalScore}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass">
            <h3>Record Score</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Current Turn: <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{game.players?.find(p => p.id === game.currentTurnPlayerId)?.name}</span>
            </p>
            <form onSubmit={handleSubmitScore} style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                autoFocus
                type="number" 
                value={turnScore} 
                onChange={(e) => setTurnScore(e.target.value)} 
                className="input-field" 
                placeholder="Enter score"
                inputMode="numeric"
              />
              <button type="submit" className="btn-primary" style={{ height: '44px' }}><ChevronRight size={20} /></button>
            </form>
            <button onClick={handleFinishGame} className="btn-ghost" style={{ width: '100%', marginTop: '1rem' }}>Finish Game</button>
          </div>
        </div>
      )}

      {view === 'history' && (
        <div className="glass fade-in">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Trophy color="var(--accent-gold)" />
            <h2 style={{ margin: 0 }}>Leaderboard</h2>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            {calculateLeaderboard().length > 0 ? (
              calculateLeaderboard().map(([name, wins], i) => (
                <div key={i} className="leaderboard-row">
                  <span>{i + 1}. {name}</span>
                  <span className="score-badge">{wins} {wins === 1 ? 'Win' : 'Wins'}</span>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No games recorded yet.</p>
            )}
          </div>

          <button onClick={() => setView('menu')} className="btn-primary" style={{ width: '100%' }}>Back to Menu</button>
        </div>
      )}
    </div>
  );
}

export default App;
