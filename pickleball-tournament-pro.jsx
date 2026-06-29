import React, { useState, useEffect, useCallback, useRef } from 'react';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONSTANTS & UTILITIES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const SKILL_LEVELS = {
  1: { name: 'Beginner', stars: 1, color: '#94a3b8' },
  2: { name: 'Novice', stars: 2, color: '#22c55e' },
  3: { name: 'Intermediate', stars: 3, color: '#3b82f6' },
  4: { name: 'Advanced', stars: 4, color: '#a855f7' },
  5: { name: 'Elite', stars: 5, color: '#f59e0b' },
};

const DIVISIONS = ['Novice', 'Intermediate'];
const GAME_FORMATS = [
  { label: 'First to 11', value: 11 },
  { label: 'First to 15', value: 15 },
  { label: 'First to 21', value: 21 },
];

const DEFAULT_CONFIG = {
  gameFormat: 15,
  winByTwo: false,
  courtCount: 2,
  pointsForWin: 2,
  pointsForLoss: 0,
};

const uid = () => Math.random().toString(36).slice(2, 11);

// Test data: 60 players (30 men, 30 women) with varied skill levels
const TEST_PLAYERS_60 = [
  // Men (30)
  { name: 'Alex Chen', gender: 'M', skill: 5, club: 'Pickleball Elite', phone: '(555) 001-0001' },
  { name: 'Brandon Miles', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0002' },
  { name: 'Carlos Rodriguez', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0003' },
  { name: 'David Thompson', gender: 'M', skill: 2, club: 'Weekend Picklers', phone: '(555) 001-0004' },
  { name: 'Eric Johnson', gender: 'M', skill: 5, club: 'Pickleball Elite', phone: '(555) 001-0005' },
  { name: 'Frank Wu', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0006' },
  { name: 'George Martinez', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0007' },
  { name: 'Henry Davis', gender: 'M', skill: 2, club: 'Weekend Picklers', phone: '(555) 001-0008' },
  { name: 'Ian Patterson', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0009' },
  { name: 'Jake Sullivan', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0010' },
  { name: 'Kevin Jackson', gender: 'M', skill: 5, club: 'Pickleball Elite', phone: '(555) 001-0011' },
  { name: 'Liam Anderson', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0012' },
  { name: 'Marcus Brown', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0013' },
  { name: 'Nathan Lewis', gender: 'M', skill: 2, club: 'Weekend Picklers', phone: '(555) 001-0014' },
  { name: 'Oliver White', gender: 'M', skill: 5, club: 'Pickleball Elite', phone: '(555) 001-0015' },
  { name: 'Patrick Harris', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0016' },
  { name: 'Quincy Martin', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0017' },
  { name: 'Ryan Taylor', gender: 'M', skill: 2, club: 'Weekend Picklers', phone: '(555) 001-0018' },
  { name: 'Samuel Green', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0019' },
  { name: 'Thomas Moore', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0020' },
  { name: 'Ulysses Jackson', gender: 'M', skill: 5, club: 'Pickleball Elite', phone: '(555) 001-0021' },
  { name: 'Victor Lopez', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0022' },
  { name: 'Wyatt Clark', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0023' },
  { name: 'Xavier Price', gender: 'M', skill: 2, club: 'Weekend Picklers', phone: '(555) 001-0024' },
  { name: 'Yancy Bennett', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0025' },
  { name: 'Zachary Roberts', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0026' },
  { name: 'Adrian Phillips', gender: 'M', skill: 5, club: 'Pickleball Elite', phone: '(555) 001-0027' },
  { name: 'Blake Edwards', gender: 'M', skill: 4, club: 'Court Warriors', phone: '(555) 001-0028' },
  { name: 'Cody Collins', gender: 'M', skill: 3, club: 'Pickleball Pro', phone: '(555) 001-0029' },
  { name: 'Devin Stewart', gender: 'M', skill: 2, club: 'Weekend Picklers', phone: '(555) 001-0030' },
  
  // Women (30)
  { name: 'Amy Wong', gender: 'F', skill: 5, club: 'Pickleball Elite', phone: '(555) 002-0001' },
  { name: 'Bella Garcia', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0002' },
  { name: 'Claire Bennett', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0003' },
  { name: 'Diana Holmes', gender: 'F', skill: 2, club: 'Weekend Picklers', phone: '(555) 002-0004' },
  { name: 'Emma Stone', gender: 'F', skill: 5, club: 'Pickleball Elite', phone: '(555) 002-0005' },
  { name: 'Fiona Murphy', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0006' },
  { name: 'Grace Lee', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0007' },
  { name: 'Hannah Schmidt', gender: 'F', skill: 2, club: 'Weekend Picklers', phone: '(555) 002-0008' },
  { name: 'Iris Johnson', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0009' },
  { name: 'Jessica Williams', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0010' },
  { name: 'Katherine Miller', gender: 'F', skill: 5, club: 'Pickleball Elite', phone: '(555) 002-0011' },
  { name: 'Laura Davis', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0012' },
  { name: 'Monica Garcia', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0013' },
  { name: 'Nicole Brown', gender: 'F', skill: 2, club: 'Weekend Picklers', phone: '(555) 002-0014' },
  { name: 'Olivia Taylor', gender: 'F', skill: 5, club: 'Pickleball Elite', phone: '(555) 002-0015' },
  { name: 'Pamela Anderson', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0016' },
  { name: 'Quinn Rivera', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0017' },
  { name: 'Rachel King', gender: 'F', skill: 2, club: 'Weekend Picklers', phone: '(555) 002-0018' },
  { name: 'Sarah Martinez', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0019' },
  { name: 'Tina Lopez', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0020' },
  { name: 'Uma Patel', gender: 'F', skill: 5, club: 'Pickleball Elite', phone: '(555) 002-0021' },
  { name: 'Victoria Chen', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0022' },
  { name: 'Wendy White', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0023' },
  { name: 'Xandra Green', gender: 'F', skill: 2, club: 'Weekend Picklers', phone: '(555) 002-0024' },
  { name: 'Yara Jackson', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0025' },
  { name: 'Zoe Thompson', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0026' },
  { name: 'Abby Wilson', gender: 'F', skill: 5, club: 'Pickleball Elite', phone: '(555) 002-0027' },
  { name: 'Bailey Harris', gender: 'F', skill: 4, club: 'Court Warriors', phone: '(555) 002-0028' },
  { name: 'Chelsea Young', gender: 'F', skill: 3, club: 'Pickleball Pro', phone: '(555) 002-0029' },
  { name: 'Danielle Pierce', gender: 'F', skill: 2, club: 'Weekend Picklers', phone: '(555) 002-0030' },
];

const Stars = ({ level, size = 'sm' }) => {
  const sizeMap = { sm: 14, md: 16, lg: 20 };
  return (
    <span style={{ color: SKILL_LEVELS[level]?.color || '#94a3b8', fontSize: sizeMap[size], letterSpacing: -1 }}>
      {'★'.repeat(level)}{'☆'.repeat(5 - level)}
    </span>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const Button = ({ children, onClick, variant = 'primary', size = 'md', disabled, fullWidth, style = {} }) => {
  const baseStyles = {
    fontFamily: 'inherit',
    fontWeight: 600,
    border: 'none',
    borderRadius: 10,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    opacity: disabled ? 0.5 : 1,
    width: fullWidth ? '100%' : 'auto',
    ...style,
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      color: '#fff',
      padding: size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 24px' : '8px 16px',
      fontSize: size === 'sm' ? 12 : size === 'lg' ? 16 : 14,
    },
    secondary: {
      background: 'var(--card)',
      color: 'var(--text)',
      border: '1px solid var(--border)',
      padding: size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 24px' : '8px 16px',
      fontSize: size === 'sm' ? 12 : size === 'lg' ? 16 : 14,
    },
    ghost: {
      background: 'transparent',
      color: 'var(--muted)',
      border: '1px solid var(--border)',
      padding: size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 24px' : '8px 16px',
      fontSize: size === 'sm' ? 12 : size === 'lg' ? 16 : 14,
    },
    danger: {
      background: '#fee2e2',
      color: '#dc2626',
      padding: size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 24px' : '8px 16px',
      fontSize: size === 'sm' ? 12 : size === 'lg' ? 16 : 14,
    },
    outline: {
      background: 'transparent',
      color: '#10b981',
      border: '2px solid #10b981',
      padding: size === 'sm' ? '5px 11px' : size === 'lg' ? '11px 23px' : '7px 15px',
      fontSize: size === 'sm' ? 12 : size === 'lg' ? 16 : 14,
    },
  };

  return (
    <button onClick={onClick} disabled={disabled} style={{ ...baseStyles, ...variants[variant] }}>
      {children}
    </button>
  );
};

const Card = ({ children, style = {} }) => (
  <div style={{
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    ...style,
  }}>
    {children}
  </div>
);

const Input = ({ label, value, onChange, type = 'text', placeholder, options, error, required }) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <label style={{
        display: 'block',
        fontSize: 12,
        fontWeight: 700,
        marginBottom: 6,
        color: 'var(--muted)',
        letterSpacing: 0.5,
      }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
    )}
    {type === 'select' ? (
      <select value={value} onChange={(e) => onChange(e.target.value)} style={{
        width: '100%',
        padding: '10px 12px',
        background: 'var(--input)',
        border: error ? '2px solid #ef4444' : '1px solid var(--border)',
        borderRadius: 10,
        color: 'var(--text)',
        fontSize: 14,
        fontFamily: 'inherit',
        outline: 'none',
        boxSizing: 'border-box',
      }}>
        <option value="">Select {label?.toLowerCase()}</option>
        {options?.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    ) : type === 'textarea' ? (
      <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={{
        width: '100%',
        padding: '10px 12px',
        background: 'var(--input)',
        border: error ? '2px solid #ef4444' : '1px solid var(--border)',
        borderRadius: 10,
        color: 'var(--text)',
        fontSize: 14,
        fontFamily: 'inherit',
        outline: 'none',
        boxSizing: 'border-box',
        minHeight: 100,
        resize: 'vertical',
      }} />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '10px 12px',
          background: 'var(--input)',
          border: error ? '2px solid #ef4444' : '1px solid var(--border)',
          borderRadius: 10,
          color: 'var(--text)',
          fontSize: 14,
          fontFamily: 'inherit',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />
    )}
    {error && <div style={{ color: '#ef4444', fontSize: 12, marginTop: 4 }}>{error}</div>}
  </div>
);

const Modal = ({ isOpen, title, children, onClose, size = 'md' }) => {
  if (!isOpen) return null;
  const sizeMap = { sm: 400, md: 600, lg: 900 };
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: 16,
      backdropFilter: 'blur(4px)',
    }}>
      <div style={{
        background: 'var(--bg)',
        borderRadius: 20,
        border: '1px solid var(--border)',
        width: '100%',
        maxWidth: sizeMap[size],
        maxHeight: '90vh',
        overflow: 'auto',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 20,
          borderBottom: '1px solid var(--border)',
          position: 'sticky',
          top: 0,
          background: 'var(--bg)',
          zIndex: 10,
        }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0 }}>{title}</h2>
          <button onClick={onClose} style={{
            background: 'none',
            border: 'none',
            fontSize: 24,
            cursor: 'pointer',
            color: 'var(--muted)',
            padding: 0,
          }}>×</button>
        </div>
        <div style={{ padding: 20 }}>
          {children}
        </div>
      </div>
    </div>
  );
};

const Badge = ({ children, color = '#10b981', style = {} }) => (
  <span style={{
    display: 'inline-block',
    background: color + '22',
    color,
    border: `1px solid ${color}44`,
    borderRadius: 6,
    padding: '3px 10px',
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 0.5,
    ...style,
  }}>
    {children}
  </span>
);

const StatBox = ({ label, value, icon, color = '#10b981' }) => (
  <Card>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, letterSpacing: 0.5, marginBottom: 6 }}>
          {label}
        </div>
        <div style={{ fontSize: 28, fontWeight: 900, color, letterSpacing: -1 }}>
          {value}
        </div>
      </div>
      <div style={{ fontSize: 28 }}>{icon}</div>
    </div>
  </Card>
);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN APP
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function PickleballTournament() {
  const [dark, setDark] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeDivision, setActiveDivision] = useState('Novice');
  const [config, setConfig] = useState(DEFAULT_CONFIG);

  // Core data structure
  const [tournament, setTournament] = useState({
    name: 'Tournament 2024',
    Novice: {
      players: [],
      teams: [],
      brackets: [],
      schedule: [],
      matches: {},
    },
    Intermediate: {
      players: [],
      teams: [],
      brackets: [],
      schedule: [],
      matches: {},
    },
  });

  const div = tournament[activeDivision];

  // ─── Utilities ─────────────────────────────────────────────────────────────

  const updateDivision = (fn) => {
    setTournament((prev) => ({
      ...prev,
      [activeDivision]: typeof fn === 'function' ? fn(prev[activeDivision]) : fn,
    }));
  };

  const generateTeamsAuto = () => {
    const men = div.players.filter((p) => p.gender === 'M').sort(() => Math.random() - 0.5);
    const women = div.players.filter((p) => p.gender === 'F').sort(() => Math.random() - 0.5);

    const minTeams = Math.min(Math.floor(men.length / 3), Math.floor(women.length / 3));
    if (minTeams < 1) {
      alert('Need at least 3 men and 3 women to generate teams');
      return;
    }

    const teams = [];
    for (let i = 0; i < minTeams; i++) {
      // 3 men: 2 for Men's Doubles + 1 for Mixed
      const menPlayers = [men[i * 3], men[i * 3 + 1], men[i * 3 + 2]];
      // 3 women: 2 for Women's Doubles + 1 for Mixed
      const womenPlayers = [women[i * 3], women[i * 3 + 1], women[i * 3 + 2]];
      const allMembers = [...menPlayers, ...womenPlayers];

      const avgSkill = allMembers.reduce((sum, p) => sum + p.skill, 0) / allMembers.length;

      teams.push({
        id: uid(),
        name: `Team ${i + 1}`,
        players: allMembers,
        menDoublesPlayers: [menPlayers[0], menPlayers[1]],
        womenDoublesPlayers: [womenPlayers[0], womenPlayers[1]],
        mixedMale: menPlayers[2],
        mixedFemale: womenPlayers[2],
        avgSkill: avgSkill.toFixed(1),
        color: `hsl(${(i * 45) % 360}, 70%, 55%)`,
      });
    }

    updateDivision((prev) => ({ ...prev, teams }));
  };

  const generateSchedule = () => {
    if (div.teams.length < 2) {
      alert('Need at least 2 teams to generate schedule');
      return;
    }

    const schedule = [];
    const teams = div.teams;
    
    // Auto-generate brackets if teams > 5
    let brackets = [];
    if (teams.length <= 5) {
      // All teams in one bracket
      brackets = [{ id: uid(), name: 'Group A', teamIds: teams.map((t) => t.id) }];
    } else {
      // Divide teams into brackets
      const numBrackets = Math.ceil(teams.length / 5);
      for (let i = 0; i < numBrackets; i++) {
        const bracketTeams = teams.slice(i * 5, (i + 1) * 5);
        brackets.push({
          id: uid(),
          name: `Group ${String.fromCharCode(65 + i)}`,
          teamIds: bracketTeams.map((t) => t.id),
        });
      }
    }

    // Generate SINGLE round robin schedule for each bracket
    let courtIdx = 0;
    brackets.forEach((bracket) => {
      const bracketTeams = teams.filter((t) => bracket.teamIds.includes(t.id));
      const n = bracketTeams.length;

      // Single round robin (each team plays each other once)
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          schedule.push({
            id: uid(),
            teamAId: bracketTeams[i].id,
            teamBId: bracketTeams[j].id,
            bracketId: bracket.id,
            bracketName: bracket.name,
            round: Math.floor((i + j) / 2) + 1,
            status: 'pending',
            scores: null,
            court: (courtIdx % config.courtCount) + 1,
          });
          courtIdx++;
        }
      }
    });

    updateDivision((prev) => ({
      ...prev,
      schedule,
      brackets,
    }));
  };

  // ─── Standings calculation ──────────────────────────────────────────────────

  const getStandings = () => {
    const standings = {};

    div.teams.forEach((team) => {
      standings[team.id] = {
        teamId: team.id,
        teamName: team.name,
        teamColor: team.color,
        played: 0,
        wins: 0,
        losses: 0,
        gamesWon: 0,
        gamesLost: 0,
        pointsFor: 0,
        pointsAgainst: 0,
        tournamentPoints: 0,
      };
    });

    div.schedule.forEach((match) => {
      if (!match.scores) return;

      const teamA = standings[match.teamAId];
      const teamB = standings[match.teamBId];

      if (!teamA || !teamB) return;

      teamA.played++;
      teamB.played++;

      let aGameWins = 0;
      let bGameWins = 0;

      match.scores.forEach(({ a, b }) => {
        teamA.pointsFor += a;
        teamA.pointsAgainst += b;
        teamB.pointsFor += b;
        teamB.pointsAgainst += a;

        if (a > b) aGameWins++;
        else if (b > a) bGameWins++;
      });

      teamA.gamesWon += aGameWins;
      teamA.gamesLost += bGameWins;
      teamB.gamesWon += bGameWins;
      teamB.gamesLost += aGameWins;

      if (aGameWins > bGameWins) {
        teamA.wins++;
        teamA.tournamentPoints += config.pointsForWin;
        teamB.losses++;
        teamB.tournamentPoints += config.pointsForLoss;
      } else if (bGameWins > aGameWins) {
        teamB.wins++;
        teamB.tournamentPoints += config.pointsForWin;
        teamA.losses++;
        teamA.tournamentPoints += config.pointsForLoss;
      }
    });

    // If brackets exist, group standings by bracket
    if (div.brackets && div.brackets.length > 1) {
      return div.brackets.map((bracket) => ({
        bracketId: bracket.id,
        bracketName: bracket.name,
        standings: bracket.teamIds
          .map((teamId) => standings[teamId])
          .sort((a, b) => {
            if (b.wins !== a.wins) return b.wins - a.wins;
            if (b.gamesWon !== a.gamesWon) return b.gamesWon - a.gamesWon;
            return (b.pointsFor - b.pointsAgainst) - (a.pointsFor - a.pointsAgainst);
          }),
      }));
    }

    // Return all standings sorted if no brackets
    return [
      {
        bracketName: 'All Teams',
        standings: Object.values(standings).sort((a, b) => {
          if (b.wins !== a.wins) return b.wins - a.wins;
          if (b.gamesWon !== a.gamesWon) return b.gamesWon - a.gamesWon;
          return (b.pointsFor - b.pointsAgainst) - (a.pointsFor - a.pointsAgainst);
        }),
      },
    ];
  };

  // ─── JSX Conditions ────────────────────────────────────────────────────────

  const cssVars = dark
    ? {
        '--bg': '#0f172a',
        '--card': '#1e293b',
        '--input': '#0f172a',
        '--border': '#334155',
        '--text': '#f1f5f9',
        '--muted': '#94a3b8',
      }
    : {
        '--bg': '#f8fafc',
        '--card': '#ffffff',
        '--input': '#f1f5f9',
        '--border': '#e2e8f0',
        '--text': '#0f172a',
        '--muted': '#64748b',
      };

  return (
    <div style={{ ...cssVars, background: 'var(--bg)', color: 'var(--text)', minHeight: '100vh', fontFamily: "'Inter', 'Segoe UI', sans-serif", fontSize: 14 }}>
      {/* Header */}
      <header style={{
        background: dark ? '#0f172aee' : '#fffbeb',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(8px)',
      }}>
        <div style={{ maxWidth: '100%', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 70 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div style={{ fontSize: 32, animation: 'spin 3s linear infinite', flexShrink: 0 }}>🥒</div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: 18, fontWeight: 900, background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', whiteSpace: 'nowrap' }}>
                PickleLeague Pro
              </div>
              <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 1, whiteSpace: 'nowrap' }}>TOURNAMENT MANAGER</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            {/* Division Selector */}
            <div style={{ display: 'flex', gap: 8, background: 'var(--card)', padding: 4, borderRadius: 10 }}>
              {DIVISIONS.map((div_name) => (
                <button
                  key={div_name}
                  onClick={() => setActiveDivision(div_name)}
                  style={{
                    background: activeDivision === div_name ? (div_name === 'Novice' ? '#10b981' : '#3b82f6') : 'transparent',
                    color: activeDivision === div_name ? '#fff' : 'var(--muted)',
                    border: 'none',
                    borderRadius: 8,
                    padding: '6px 12px',
                    cursor: 'pointer',
                    fontWeight: activeDivision === div_name ? 700 : 500,
                    fontSize: 12,
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {div_name === 'Novice' ? '🟢' : '🔵'} <span style={{ display: 'none' }} style={{ '@media (min-width: 640px)': { display: 'inline' } }}>{div_name}</span>
                </button>
              ))}
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={() => setDark(!dark)}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '8px 10px',
                cursor: 'pointer',
                fontSize: 16,
                display: 'flex',
              }}
            >
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        {/* Tab bar - Horizontal scroll on mobile, normal grid on desktop */}
        <div style={{
          display: 'flex',
          gap: 0,
          overflowX: 'auto',
          overflowY: 'hidden',
          borderTop: '1px solid var(--border)',
          scrollBehavior: 'smooth',
          WebkitOverflowScrolling: 'touch',
        }}>
          {[
            { id: 'dashboard', label: '🏠 Dashboard' },
            { id: 'players', label: '👥 Players' },
            { id: 'teams', label: '🏆 Teams' },
            { id: 'schedule', label: '📅 Schedule' },
            { id: 'scoring', label: '⚡ Scoring' },
            { id: 'standings', label: '📊 Standings' },
            { id: 'spectator', label: '📺 Spectator' },
            { id: 'settings', label: '⚙️ Settings' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                color: activeTab === tab.id ? '#10b981' : 'var(--muted)',
                borderBottom: activeTab === tab.id ? '3px solid #10b981' : '3px solid transparent',
                padding: '12px 14px',
                cursor: 'pointer',
                fontWeight: activeTab === tab.id ? 700 : 500,
                fontSize: 13,
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
                fontFamily: 'inherit',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main content */}
      <main style={{ width: '100%', padding: '24px 16px', '@media (min-width: 768px)': { padding: '32px 24px' }, '@media (min-width: 1024px)': { padding: '32px 32px' } }}>
        <div style={{ margin: '0 auto' }}>
          {activeTab === 'dashboard' && <Dashboard div={div} config={config} tournament={tournament} setActiveTab={setActiveTab} getStandings={getStandings} updateDivision={updateDivision} activeDivision={activeDivision} />}
          {activeTab === 'players' && <PlayersTab div={div} updateDivision={updateDivision} division={activeDivision} />}
          {activeTab === 'teams' && <TeamsTab div={div} updateDivision={updateDivision} generateTeamsAuto={generateTeamsAuto} division={activeDivision} />}
          {activeTab === 'schedule' && <ScheduleTab div={div} generateSchedule={generateSchedule} config={config} />}
          {activeTab === 'scoring' && <ScoringTab div={div} updateDivision={updateDivision} config={config} />}
          {activeTab === 'standings' && <StandingsTab div={div} getStandings={getStandings} config={config} />}
          {activeTab === 'spectator' && <SpectatorTab div={div} config={config} tournament={tournament} />}
          {activeTab === 'settings' && <SettingsTab config={config} setConfig={setConfig} />}
        </div>
      </main>

      <style>{`
        * {
          box-sizing: border-box;
        }
        
        html, body, #root {
          width: 100%;
          height: 100%;
          margin: 0;
          padding: 0;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        button:hover {
          transform: translateY(-1px);
        }

        input:focus, select:focus, textarea:focus {
          border-color: #10b981 !important;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
        }

        * {
          scrollbar-width: thin;
          scrollbar-color: var(--border) var(--bg);
        }

        /* Mobile improvements */
        @media (max-width: 640px) {
          h1 { font-size: clamp(18px, 6vw, 24px) !important; }
          h2 { font-size: clamp(16px, 5vw, 20px) !important; }
          h3 { font-size: clamp(14px, 4vw, 16px) !important; }
          
          table {
            font-size: 12px;
          }
          
          button {
            padding: clamp(6px, 2vw, 10px) clamp(12px, 3vw, 20px) !important;
            font-size: clamp(11px, 2vw, 14px) !important;
          }
        }

        /* Tablet optimizations */
        @media (min-width: 641px) and (max-width: 1024px) {
          main {
            padding: 24px !important;
          }
        }

        /* Desktop optimizations */
        @media (min-width: 1025px) {
          main {
            padding: 32px !important;
          }
        }

        /* Improved table responsiveness */
        @media (max-width: 768px) {
          table {
            display: block;
            overflow-x: auto;
            white-space: nowrap;
          }
          
          thead, tbody, tr {
            display: block;
          }
          
          th, td {
            padding: 8px 4px !important;
          }
        }

        /* Touch-friendly controls on mobile */
        @media (hover: none) and (pointer: coarse) {
          button, a {
            min-height: 44px;
            min-width: 44px;
          }
        }

        /* Landscape mobile improvements */
        @media (max-height: 600px) {
          header {
            height: 60px !important;
          }
          main {
            padding: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TAB COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function Dashboard({ div, config, tournament, setActiveTab, getStandings, updateDivision, activeDivision }) {
  const totalPlayers = tournament.Novice.players.length + tournament.Intermediate.players.length;
  const totalTeams = tournament.Novice.teams.length + tournament.Intermediate.teams.length;
  const standings = getStandings();
  const completedMatches = div.schedule.filter((m) => m.scores).length;

  const handleImportTestPlayers = () => {
    const testPlayersWithIds = TEST_PLAYERS_60.map((p) => ({
      id: uid(),
      ...p,
      skill: Number(p.skill),
    }));
    updateDivision((prev) => ({
      ...prev,
      players: [...prev.players, ...testPlayersWithIds],
    }));
    alert(`✓ Imported 60 test players (30 men, 30 women) into ${activeDivision} division!`);
  };

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        '@media (min-width: 768px)': { gridTemplateColumns: '1fr auto' },
        gap: 12,
        marginBottom: 24,
      }}>
        <div>
          <h1 style={{ fontSize: 'clamp(20px, 5vw, 28px)', fontWeight: 900, marginBottom: 8, letterSpacing: -1 }}>Tournament Overview</h1>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(12px, 2vw, 14px)' }}>Manage your entire pickleball tournament in one place</p>
        </div>
      </div>

      {/* Stats Grid - Responsive */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))',
        '@media (min-width: 640px)': { gridTemplateColumns: 'repeat(2, 1fr)' },
        '@media (min-width: 1024px)': { gridTemplateColumns: 'repeat(4, 1fr)' },
        gap: 16,
        marginBottom: 32,
      }}>
        <StatBox label="Total Players" value={totalPlayers} icon="👥" color="#10b981" />
        <StatBox label="Teams" value={totalTeams} icon="🏆" color="#3b82f6" />
        <StatBox label="Matches" value={`${completedMatches}/${div.schedule.length}`} icon="⚡" color="#a855f7" />
        <StatBox label="Courts" value={config.courtCount} icon="🏸" color="#f59e0b" />
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>⚡ Quick Actions</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))',
          '@media (min-width: 640px)': { gridTemplateColumns: 'repeat(3, 1fr)' },
          '@media (min-width: 1024px)': { gridTemplateColumns: 'repeat(5, 1fr)' },
          gap: 12,
        }}>
          <Button onClick={() => setActiveTab('players')} variant="primary" style={{ fontSize: 'clamp(12px, 2vw, 14px)' }}>+ Add Player</Button>
          <Button onClick={() => setActiveTab('teams')} variant="secondary" style={{ fontSize: 'clamp(12px, 2vw, 14px)' }}>🎲 Generate Teams</Button>
          <Button onClick={() => setActiveTab('schedule')} variant="secondary" style={{ fontSize: 'clamp(12px, 2vw, 14px)' }}>📅 Build Schedule</Button>
          <Button onClick={() => setActiveTab('scoring')} variant="secondary" style={{ fontSize: 'clamp(12px, 2vw, 14px)' }}>⚡ Live Scoring</Button>
          <Button onClick={handleImportTestPlayers} variant="outline" style={{ fontSize: 'clamp(12px, 2vw, 14px)' }}>📥 Test 60 Players</Button>
        </div>
      </Card>

      {/* Tournament Progress */}
      {div.schedule.length > 0 && (
        <Card>
          <h2 style={{ fontSize: 14, fontWeight: 800, marginBottom: 12 }}>Tournament Progress</h2>
          <div style={{ background: 'var(--input)', borderRadius: 8, height: 12, overflow: 'hidden', marginBottom: 8 }}>
            <div
              style={{
                height: '100%',
                width: `${(completedMatches / div.schedule.length) * 100}%`,
                background: 'linear-gradient(90deg, #10b981 0%, #3b82f6 100%)',
                transition: 'width 0.5s ease',
              }}
            />
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 12 }}>
            {completedMatches} of {div.schedule.length} matches completed ({Math.round((completedMatches / div.schedule.length) * 100)}%)
          </p>
        </Card>
      )}

      {/* Current Leaders */}
      {standings.length > 0 && (
        <Card>
          <h2 style={{ fontSize: 14, fontWeight: 800, marginBottom: 12 }}>🏆 Current Leaders</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
            {standings.slice(0, 3).map((team, idx) => (
              <div key={team.teamId} style={{
                background: 'var(--input)',
                borderRadius: 10,
                padding: 12,
                textAlign: 'center',
              }}>
                <div style={{ fontSize: 24, marginBottom: 4 }}>
                  {idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}
                </div>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{team.teamName}</div>
                <div style={{ fontSize: 14, fontWeight: 900, color: '#10b981' }}>{team.wins}W–{team.losses}L</div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function PlayersTab({ div, updateDivision, division }) {
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    gender: 'M',
    skill: 3,
    club: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.gender) newErrors.gender = 'Gender is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    updateDivision((prev) => {
      if (editingId) {
        return {
          ...prev,
          players: prev.players.map((p) => p.id === editingId ? { ...p, ...form } : p),
        };
      } else {
        return {
          ...prev,
          players: [...prev.players, { id: uid(), ...form, skill: Number(form.skill) }],
        };
      }
    });

    setShowModal(false);
    setForm({ name: '', gender: 'M', skill: 3, club: '', phone: '' });
    setEditingId(null);
    setErrors({});
  };

  const handleEdit = (player) => {
    setForm({ name: player.name, gender: player.gender, skill: player.skill, club: player.club || '', phone: player.phone || '' });
    setEditingId(player.id);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this player?')) {
      updateDivision((prev) => ({ ...prev, players: prev.players.filter((p) => p.id !== id) }));
    }
  };

  const men = div.players.filter((p) => p.gender === 'M');
  const women = div.players.filter((p) => p.gender === 'F');

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        '@media (min-width: 768px)': { gridTemplateColumns: '1fr auto' },
        gap: 16,
        marginBottom: 24,
        alignItems: 'start',
      }}>
        <div>
          <h1 style={{ fontSize: 'clamp(20px, 5vw, 24px)', fontWeight: 900, marginBottom: 4 }}>👥 Players</h1>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(12px, 2vw, 14px)' }}>{men.length} men · {women.length} women · {div.players.length} total</p>
        </div>
        <Button onClick={() => { setEditingId(null); setForm({ name: '', gender: 'M', skill: 3, club: '', phone: '' }); setShowModal(true); }} size="lg">
          + Register Player
        </Button>
      </div>

      {/* Men's Players */}
      <Card>
        <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>♂ Men ({men.length})</h2>
        {men.length === 0 ? (
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>No male players registered yet</p>
        ) : (
          <div>
            {men.map((player) => (
              <div key={player.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, marginBottom: 2 }}>{player.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                    <Stars level={player.skill} /> {SKILL_LEVELS[player.skill].name}
                    {player.club && ` • ${player.club}`}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(player)}>Edit</Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(player.id)}>Delete</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Women's Players */}
      <Card>
        <h2 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>♀ Women ({women.length})</h2>
        {women.length === 0 ? (
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>No female players registered yet</p>
        ) : (
          <div>
            {women.map((player) => (
              <div key={player.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, marginBottom: 2 }}>{player.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                    <Stars level={player.skill} /> {SKILL_LEVELS[player.skill].name}
                    {player.club && ` • ${player.club}`}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(player)}>Edit</Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(player.id)}>Delete</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Add/Edit Modal */}
      <Modal isOpen={showModal} title={editingId ? 'Edit Player' : 'Register Player'} onClose={() => setShowModal(false)} size="md">
        <Input
          label="Player Name"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
          placeholder="John Doe"
          error={errors.name}
          required
        />
        <Input
          label="Gender"
          type="select"
          value={form.gender}
          onChange={(v) => setForm({ ...form, gender: v })}
          options={[
            { value: 'M', label: '♂ Male' },
            { value: 'F', label: '♀ Female' },
          ]}
          error={errors.gender}
          required
        />
        <Input
          label="Skill Rating"
          type="select"
          value={form.skill}
          onChange={(v) => setForm({ ...form, skill: Number(v) })}
          options={[1, 2, 3, 4, 5].map((level) => ({
            value: level,
            label: `${SKILL_LEVELS[level].name} ${'★'.repeat(level)}`,
          }))}
          required
        />
        <Input
          label="Club (optional)"
          value={form.club}
          onChange={(v) => setForm({ ...form, club: v })}
          placeholder="e.g., Pickleball Club of..." />
        <Input
          label="Phone (optional)"
          type="tel"
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
          placeholder="(555) 123-4567"
        />

        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          <Button onClick={handleSave} size="lg" fullWidth>
            {editingId ? 'Update Player' : 'Register Player'}
          </Button>
          <Button onClick={() => setShowModal(false)} variant="secondary" size="lg" fullWidth>Cancel</Button>
        </div>
      </Modal>
    </div>
  );
}

function TeamsTab({ div, updateDivision, generateTeamsAuto, division }) {
  const [showModal, setShowModal] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!teamName.trim()) newErrors.name = 'Team name is required';
    if (selectedPlayers.length !== 6) newErrors.players = 'Select exactly 6 players (3M, 3F)';
    const selectedPlayerObjs = div.players.filter((p) => selectedPlayers.includes(p.id));
    const menCount = selectedPlayerObjs.filter((p) => p.gender === 'M').length;
    const womenCount = selectedPlayerObjs.filter((p) => p.gender === 'F').length;
    if (menCount !== 3 || womenCount !== 3) {
      newErrors.composition = 'Must have exactly 3 men and 3 women (2+1 each for doubles & mixed)';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateTeam = () => {
    if (!validateForm()) return;

    const selectedPlayerObjs = div.players.filter((p) => selectedPlayers.includes(p.id));
    const menPlayers = selectedPlayerObjs.filter((p) => p.gender === 'M');
    const womenPlayers = selectedPlayerObjs.filter((p) => p.gender === 'F');
    
    const avgSkill = (selectedPlayerObjs.reduce((sum, p) => sum + p.skill, 0) / selectedPlayerObjs.length).toFixed(1);

    updateDivision((prev) => ({
      ...prev,
      teams: [
        ...prev.teams,
        {
          id: uid(),
          name: teamName,
          players: selectedPlayerObjs,
          menDoublesPlayers: menPlayers.slice(0, 2),
          womenDoublesPlayers: womenPlayers.slice(0, 2),
          mixedMale: menPlayers[2],
          mixedFemale: womenPlayers[2],
          avgSkill,
          color: `hsl(${(prev.teams.length * 60) % 360}, 70%, 55%)`,
        },
      ],
    }));

    setShowModal(false);
    setTeamName('');
    setSelectedPlayers([]);
    setErrors({});
  };

  const handleDeleteTeam = (teamId) => {
    if (window.confirm('Delete this team?')) {
      updateDivision((prev) => ({ ...prev, teams: prev.teams.filter((t) => t.id !== teamId) }));
    }
  };

  const usedPlayerIds = new Set(div.teams.flatMap((t) => t.players.map((p) => p.id)));
  const availablePlayers = div.players.filter((p) => !usedPlayerIds.has(p.id));

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        '@media (min-width: 768px)': { gridTemplateColumns: '1fr auto' },
        gap: 16,
        marginBottom: 24,
        alignItems: 'start',
      }}>
        <div>
          <h1 style={{ fontSize: 'clamp(20px, 5vw, 24px)', fontWeight: 900, marginBottom: 4 }}>🏆 Teams</h1>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(12px, 2vw, 14px)' }}>{div.teams.length} teams</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8, width: '100%', '@media (min-width: 768px)': { width: 'auto', gridTemplateColumns: '1fr 1fr' } }}>
          <Button onClick={generateTeamsAuto} variant="outline">🎲 Auto-Generate</Button>
          <Button onClick={() => { setShowModal(true); setTeamName(''); setSelectedPlayers([]); setErrors({}); }} size="lg">+ Create Team</Button>
        </div>
      </div>

      {div.teams.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🏐</div>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>No teams yet</h2>
          <p style={{ color: 'var(--muted)', marginBottom: 16 }}>Create teams automatically or manually</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Button onClick={generateTeamsAuto} variant="primary">Auto-Generate from Players</Button>
            <Button onClick={() => setShowModal(true)} variant="secondary">Create Manually</Button>
          </div>
        </Card>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          '@media (min-width: 640px)': { gridTemplateColumns: 'repeat(2, 1fr)' },
          '@media (min-width: 1024px)': { gridTemplateColumns: 'repeat(3, 1fr)' },
          '@media (min-width: 1280px)': { gridTemplateColumns: 'repeat(4, 1fr)' },
          gap: 16,
        }}>
          {div.teams.map((team) => {
            return (
              <Card key={team.id}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      background: team.color,
                    }} />
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 800, margin: 0 }}>{team.name}</h3>
                      <Badge color={SKILL_LEVELS[Math.round(Number(team.avgSkill))].color} style={{ marginTop: 4 }}>
                        Avg: ★ {team.avgSkill}
                      </Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="danger" onClick={() => handleDeleteTeam(team.id)}>×</Button>
                </div>

                <div style={{ marginTop: 12, fontSize: 12 }}>
                  {/* Men's Doubles */}
                  {team.menDoublesPlayers && team.menDoublesPlayers.length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ color: '#3b82f6', fontWeight: 700, fontSize: 11, marginBottom: 4, letterSpacing: 0.5 }}>♂♂ MEN'S DOUBLES</div>
                      {team.menDoublesPlayers.map((p) => (
                        <div key={p.id} style={{ padding: '3px 0', color: '#3b82f6' }}>
                          {p.name} <span style={{ color: 'var(--muted)', fontSize: 10 }}><Stars level={p.skill} size="sm" /></span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Women's Doubles */}
                  {team.womenDoublesPlayers && team.womenDoublesPlayers.length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ color: '#ec4899', fontWeight: 700, fontSize: 11, marginBottom: 4, letterSpacing: 0.5 }}>♀♀ WOMEN'S DOUBLES</div>
                      {team.womenDoublesPlayers.map((p) => (
                        <div key={p.id} style={{ padding: '3px 0', color: '#ec4899' }}>
                          {p.name} <span style={{ color: 'var(--muted)', fontSize: 10 }}><Stars level={p.skill} size="sm" /></span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Mixed Doubles */}
                  {team.mixedMale && team.mixedFemale && (
                    <div>
                      <div style={{ color: '#10b981', fontWeight: 700, fontSize: 11, marginBottom: 4, letterSpacing: 0.5 }}>🔀 MIXED DOUBLES</div>
                      <div style={{ padding: '3px 0', color: '#10b981' }}>
                        {team.mixedMale.name} <span style={{ color: 'var(--muted)', fontSize: 10 }}><Stars level={team.mixedMale.skill} size="sm" /></span>
                      </div>
                      <div style={{ padding: '3px 0', color: '#10b981' }}>
                        {team.mixedFemale.name} <span style={{ color: 'var(--muted)', fontSize: 10 }}><Stars level={team.mixedFemale.skill} size="sm" /></span>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Create Team Modal */}
      <Modal isOpen={showModal} title="Create Team" onClose={() => setShowModal(false)} size="lg">
        <Input
          label="Team Name"
          value={teamName}
          onChange={setTeamName}
          placeholder="e.g., Team Alpha"
          error={errors.name}
          required
        />

        <div style={{ marginBottom: 16 }}>
          <label style={{
            display: 'block',
            fontSize: 12,
            fontWeight: 700,
            marginBottom: 8,
            color: 'var(--muted)',
            letterSpacing: 0.5,
          }}>
            SELECT PLAYERS (3 Men, 3 Women) {errors.players && <span style={{ color: '#ef4444' }}>— {errors.players}</span>}
            {errors.composition && <span style={{ color: '#ef4444' }}>— {errors.composition}</span>}
          </label>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, maxHeight: 300, overflowY: 'auto' }}>
            {availablePlayers.map((player) => (
              <div
                key={player.id}
                onClick={() => setSelectedPlayers((prev) => prev.includes(player.id) ? prev.filter((id) => id !== player.id) : [...prev, player.id])}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  border: selectedPlayers.includes(player.id) ? '2px solid #10b981' : '1px solid var(--border)',
                  background: selectedPlayers.includes(player.id) ? 'rgba(16, 185, 129, 0.1)' : 'var(--input)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: 2 }}>
                  <input type="checkbox" checked={selectedPlayers.includes(player.id)} onChange={() => {}} style={{ marginRight: 6 }} />
                  {player.name}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  {player.gender === 'M' ? '♂ Male' : '♀ Female'} • <Stars level={player.skill} size="sm" />
                </div>
              </div>
            ))}
          </div>

          {availablePlayers.length === 0 && (
            <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 12 }}>All players are already in teams</p>
          )}
        </div>

        <div style={{ display: 'flex', gap: 12 }}>
          <Button onClick={handleCreateTeam} size="lg" fullWidth>Create Team ({selectedPlayers.length}/6)</Button>
          <Button onClick={() => setShowModal(false)} variant="secondary" size="lg" fullWidth>Cancel</Button>
        </div>
      </Modal>
    </div>
  );
}

function ScheduleTab({ div, generateSchedule, config }) {
  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        '@media (min-width: 768px)': { gridTemplateColumns: '1fr auto' },
        gap: 16,
        marginBottom: 24,
        alignItems: 'start',
      }}>
        <div>
          <h1 style={{ fontSize: 'clamp(20px, 5vw, 24px)', fontWeight: 900, marginBottom: 4 }}>📅 Schedule</h1>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(12px, 2vw, 14px)' }}>Double round robin with {config.courtCount} court(s)</p>
        </div>
        <Button onClick={generateSchedule} size="lg">⚙️ Generate Schedule</Button>
      </div>

      {div.schedule.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>No schedule yet</h2>
          <p style={{ color: 'var(--muted)' }}>Create teams first, then generate the match schedule</p>
        </Card>
      ) : (
        <div>
          {/* Show bracket info if exists */}
          {div.brackets && div.brackets.length > 1 && (
            <Card style={{ background: 'rgba(16, 185, 129, 0.05)', borderColor: '#10b981', marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 20 }}>🗂️</span>
                <h2 style={{ fontSize: 16, fontWeight: 800, margin: 0 }}>Tournament Brackets</h2>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 13, margin: '8px 0 0 0' }}>
                {div.teams.length} teams divided into {div.brackets.length} groups with automatic round-robin scheduling
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: 12,
                marginTop: 12,
              }}>
                {div.brackets.map((bracket) => {
                  const bracketTeamCount = bracket.teamIds.length;
                  const bracketMatches = div.schedule.filter((m) => m.bracketId === bracket.id);
                  return (
                    <div key={bracket.id} style={{
                      background: 'var(--card)',
                      padding: 12,
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                    }}>
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{bracket.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        {bracketTeamCount} teams • {bracketMatches.length} matches
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {/* Schedule by bracket */}
          {(() => {
            const roundMap = {};
            div.schedule.forEach((match) => {
              const key = `${match.bracketId || 'all'}-${match.round}`;
              if (!roundMap[key]) roundMap[key] = [];
              roundMap[key].push(match);
            });

            return Object.entries(roundMap).map(([key, matches]) => {
              const [bracketId, round] = key.split('-');
              const bracket = div.brackets?.find((b) => b.id === bracketId);
              const bracketName = bracket?.name || 'All Teams';

              return (
                <Card key={key}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 12,
                  }}>
                    <h2 style={{ fontSize: 15, fontWeight: 800, margin: 0 }}>
                      {bracketName} — Round {round}
                    </h2>
                    <Badge color={bracket ? '#3b82f6' : '#10b981'}>
                      {matches.length} match{matches.length !== 1 ? 'es' : ''}
                    </Badge>
                  </div>
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                      <thead>
                        <tr style={{ borderBottom: '2px solid var(--border)' }}>
                          <th style={{ padding: '10px 8px', textAlign: 'left', fontWeight: 700, color: 'var(--muted)' }}>Court</th>
                          <th style={{ padding: '10px 8px', textAlign: 'left', fontWeight: 700, color: 'var(--muted)' }}>Team A</th>
                          <th style={{ padding: '10px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--muted)' }}>vs</th>
                          <th style={{ padding: '10px 8px', textAlign: 'left', fontWeight: 700, color: 'var(--muted)' }}>Team B</th>
                          <th style={{ padding: '10px 8px', textAlign: 'left', fontWeight: 700, color: 'var(--muted)' }}>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {matches.map((match) => {
                          const teamA = div.teams.find((t) => t.id === match.teamAId);
                          const teamB = div.teams.find((t) => t.id === match.teamBId);
                          return (
                            <tr key={match.id} style={{ borderBottom: '1px solid var(--border)' }}>
                              <td style={{ padding: '10px 8px' }}>🏸 {match.court}</td>
                              <td style={{ padding: '10px 8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: teamA?.color }} />
                                  <span style={{ fontWeight: 600 }}>{teamA?.name}</span>
                                </div>
                              </td>
                              <td style={{ padding: '10px 8px', textAlign: 'center', color: 'var(--muted)' }}>vs</td>
                              <td style={{ padding: '10px 8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: teamB?.color }} />
                                  <span style={{ fontWeight: 600 }}>{teamB?.name}</span>
                                </div>
                              </td>
                              <td style={{ padding: '10px 8px' }}>
                                {match.scores ? (
                                  <Badge color="#10b981">✓ Completed</Badge>
                                ) : (
                                  <Badge color="#a855f7">Pending</Badge>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              );
            });
          })()}
        </div>
      )}
    </div>
  );
}

function ScoringTab({ div, updateDivision, config }) {
  const [activeMatches, setActiveMatches] = useState({});
  const [expandedMatch, setExpandedMatch] = useState(null);
  const [autoQueueMode, setAutoQueueMode] = useState('court');
  const [editingTeam, setEditingTeam] = useState(null);
  const [editForm, setEditForm] = useState({ menPlayers: [], womenPlayers: [], mixedMale: null, mixedFemale: null });

  const pendingMatches = div.schedule.filter((m) => !m.scores);

  const openMatch = (match) => {
    if (!activeMatches[match.id]) {
      setActiveMatches((prev) => ({
        ...prev,
        [match.id]: {
          scores: [{ a: 0, b: 0 }, { a: 0, b: 0 }, { a: 0, b: 0 }],
          timers: [
            { elapsed: 0, isRunning: false },
            { elapsed: 0, isRunning: false },
            { elapsed: 0, isRunning: false },
          ],
        },
      }));
    }
    setExpandedMatch(match.id);
  };

  const closeMatch = (matchId) => {
    setActiveMatches((prev) => {
      const updated = { ...prev };
      delete updated[matchId];
      return updated;
    });
    if (expandedMatch === matchId) {
      setExpandedMatch(null);
    }
  };

  const openEditTeam = (teamId) => {
    const team = div.teams.find((t) => t.id === teamId);
    if (team) {
      setEditingTeam(teamId);
      setEditForm({
        menPlayers: team.menDoublesPlayers || [],
        womenPlayers: team.womenDoublesPlayers || [],
        mixedMale: team.mixedMale,
        mixedFemale: team.mixedFemale,
      });
    }
  };

  const saveTeamEdit = () => {
    if (!editingTeam) return;

    updateDivision((prev) => ({
      ...prev,
      teams: prev.teams.map((t) =>
        t.id === editingTeam
          ? {
              ...t,
              menDoublesPlayers: editForm.menPlayers,
              womenDoublesPlayers: editForm.womenPlayers,
              mixedMale: editForm.mixedMale,
              mixedFemale: editForm.mixedFemale,
            }
          : t
      ),
    }));

    setEditingTeam(null);
  };

  const submitScores = (matchId) => {
    const matchData = activeMatches[matchId];
    if (!matchData) return;

    const currentMatch = div.schedule.find((m) => m.id === matchId);
    const currentCourt = currentMatch.court;

    updateDivision((prev) => ({
      ...prev,
      schedule: prev.schedule.map((m) =>
        m.id === matchId ? { ...m, scores: matchData.scores } : m
      ),
    }));

    closeMatch(matchId);

    // Auto-queue next match based on mode
    if (autoQueueMode === 'off') return;

    const allPending = pendingMatches.filter((m) => m.id !== matchId && !activeMatches[m.id]);
    if (allPending.length === 0) return;

    let nextMatch;

    if (autoQueueMode === 'court') {
      // Find next match on SAME court
      const courtMatches = allPending.filter((m) => m.court === currentCourt);
      if (courtMatches.length > 0) {
        // Sort by round
        nextMatch = courtMatches.sort((a, b) => a.round - b.round)[0];
      } else {
        // No more matches on this court, get any next match
        nextMatch = allPending.sort((a, b) => {
          if (a.court !== b.court) return a.court - b.court;
          return a.round - b.round;
        })[0];
      }
    } else if (autoQueueMode === 'any') {
      // Find any next match, sorted by court then round
      nextMatch = allPending.sort((a, b) => {
        if (a.court !== b.court) return a.court - b.court;
        return a.round - b.round;
      })[0];
    }

    // Auto-open next match
    if (nextMatch) {
      setTimeout(() => {
        openMatch(nextMatch);
      }, 300);
    }
  };

  const toggleTimer = (matchId, gameIndex) => {
    setActiveMatches((prev) => ({
      ...prev,
      [matchId]: {
        ...prev[matchId],
        timers: prev[matchId].timers.map((timer, i) =>
          i === gameIndex
            ? { ...timer, isRunning: !timer.isRunning }
            : timer
        ),
      },
    }));
  };

  const resetTimer = (matchId, gameIndex) => {
    setActiveMatches((prev) => ({
      ...prev,
      [matchId]: {
        ...prev[matchId],
        timers: prev[matchId].timers.map((timer, i) =>
          i === gameIndex
            ? { elapsed: 0, isRunning: false }
            : timer
        ),
      },
    }));
  };

  const updateScore = (matchId, gameIndex, team, delta) => {
    setActiveMatches((prev) => ({
      ...prev,
      [matchId]: {
        ...prev[matchId],
        scores: prev[matchId].scores.map((score, i) =>
          i === gameIndex
            ? {
                ...score,
                [team]: Math.max(0, score[team] + delta),
              }
            : score
        ),
      },
    }));
  };

  // Timer effect
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveMatches((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((matchId) => {
          updated[matchId].timers = updated[matchId].timers.map((timer) =>
            timer.isRunning
              ? { ...timer, elapsed: timer.elapsed + 1 }
              : timer
          );
        });
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const categories = ['Men\'s Doubles', 'Women\'s Doubles', 'Mixed Doubles'];
  const categoryPlayers = ['menDoublesPlayers', 'womenDoublesPlayers', ['mixedMale', 'mixedFemale']];

  const getAutoQueueButtonText = (currentCourt) => {
    if (autoQueueMode === 'off') return '✓ Submit & Done';
    if (autoQueueMode === 'court') return `✓ Submit & Next Court ${currentCourt}`;
    return '✓ Submit & Queue Next';
  };

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        '@media (min-width: 768px)': { gridTemplateColumns: '1fr auto' },
        gap: 16,
        marginBottom: 24,
      }}>
        <div>
          <h1 style={{ fontSize: 'clamp(20px, 5vw, 24px)', fontWeight: 900, marginBottom: 4 }}>⚡ Live Scoring</h1>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(12px, 2vw, 14px)' }}>
            First to {config.gameFormat} • {Object.keys(activeMatches).length} active • {pendingMatches.length - Object.keys(activeMatches).length} waiting
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)' }}>Queue:</div>
          <div style={{ display: 'flex', gap: 4 }}>
            <Button
              size="sm"
              variant={autoQueueMode === 'off' ? 'primary' : 'secondary'}
              onClick={() => setAutoQueueMode('off')}
              style={{ fontSize: 11 }}
            >
              Off
            </Button>
            <Button
              size="sm"
              variant={autoQueueMode === 'court' ? 'primary' : 'secondary'}
              onClick={() => setAutoQueueMode('court')}
              style={{ fontSize: 11 }}
            >
              Court
            </Button>
            <Button
              size="sm"
              variant={autoQueueMode === 'any' ? 'primary' : 'secondary'}
              onClick={() => setAutoQueueMode('any')}
              style={{ fontSize: 11 }}
            >
              Any
            </Button>
          </div>
        </div>
      </div>

      {/* Active Matches Grid */}
      {Object.keys(activeMatches).length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          '@media (min-width: 1024px)': { gridTemplateColumns: 'repeat(2, 1fr)' },
          gap: 16,
          marginBottom: 24,
        }}>
          {Object.entries(activeMatches).map(([matchId, matchData]) => {
            const match = div.schedule.find((m) => m.id === matchId);
            const teamA = div.teams.find((t) => t.id === match.teamAId);
            const teamB = div.teams.find((t) => t.id === match.teamBId);
            const isExpanded = expandedMatch === matchId;

            return (
              <Card
                key={matchId}
                style={{
                  border: isExpanded ? '2px solid #10b981' : '1px solid var(--border)',
                  background: isExpanded ? 'rgba(16, 185, 129, 0.05)' : 'var(--card)',
                  transition: 'all 0.2s ease',
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div>
                    <Badge color="#a855f7" style={{ marginRight: 8 }}>Round {match.round}</Badge>
                    <Badge color="#3b82f6">Court {match.court}</Badge>
                  </div>
                  <button
                    onClick={() => closeMatch(matchId)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: 20,
                      cursor: 'pointer',
                      color: 'var(--muted)',
                    }}
                  >
                    ✕
                  </button>
                </div>

                {/* Team vs with Players */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 12, marginBottom: 12, alignItems: 'flex-start' }}>
                  {/* Team A */}
                  <div style={{
                    background: 'var(--input)',
                    padding: 10,
                    borderRadius: 8,
                    textAlign: 'left',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: teamA?.color }} />
                      <div style={{ fontWeight: 800, fontSize: 12, flex: 1 }}>{teamA?.name}</div>
                      <Button size="sm" variant="ghost" onClick={() => openEditTeam(teamA?.id)} style={{ padding: '2px 6px' }}>✏️</Button>
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--muted)', lineHeight: 1.5 }}>
                      {teamA?.menDoublesPlayers?.map((p) => (
                        <div key={p.id}>♂ {p.name}</div>
                      ))}
                      {teamA?.womenDoublesPlayers?.map((p) => (
                        <div key={p.id}>♀ {p.name}</div>
                      ))}
                      {teamA?.mixedMale && (
                        <div>🔀 {teamA.mixedMale.name}</div>
                      )}
                      {teamA?.mixedFemale && (
                        <div>🔀 {teamA.mixedFemale.name}</div>
                      )}
                    </div>
                  </div>

                  <div style={{ color: 'var(--muted)', fontWeight: 700, fontSize: 12 }}>VS</div>

                  {/* Team B */}
                  <div style={{
                    background: 'var(--input)',
                    padding: 10,
                    borderRadius: 8,
                    textAlign: 'left',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: teamB?.color }} />
                      <div style={{ fontWeight: 800, fontSize: 12, flex: 1 }}>{teamB?.name}</div>
                      <Button size="sm" variant="ghost" onClick={() => openEditTeam(teamB?.id)} style={{ padding: '2px 6px' }}>✏️</Button>
                    </div>
                    <div style={{ fontSize: 10, color: 'var(--muted)', lineHeight: 1.5 }}>
                      {teamB?.menDoublesPlayers?.map((p) => (
                        <div key={p.id}>♂ {p.name}</div>
                      ))}
                      {teamB?.womenDoublesPlayers?.map((p) => (
                        <div key={p.id}>♀ {p.name}</div>
                      ))}
                      {teamB?.mixedMale && (
                        <div>🔀 {teamB.mixedMale.name}</div>
                      )}
                      {teamB?.mixedFemale && (
                        <div>🔀 {teamB.mixedFemale.name}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Score Summary */}
                <div style={{
                  background: 'var(--input)',
                  padding: 10,
                  borderRadius: 8,
                  marginBottom: 12,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 8,
                }}>
                  {categories.map((cat, i) => (
                    <div key={cat} style={{ textAlign: 'center', fontSize: 11, cursor: 'pointer', padding: '4px 0' }} onClick={() => setExpandedMatch(matchId)}>
                      <div style={{ color: 'var(--muted)', marginBottom: 2, fontWeight: 700 }}>{['♂', '♀', '🔀'][i]}</div>
                      <div style={{ fontWeight: 900, fontSize: 16 }}>
                        {matchData.scores[i].a} : {matchData.scores[i].b}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Expanded View */}
                {isExpanded && (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                    {categories.map((cat, i) => {
                      const playerKeys = categoryPlayers[i];
                      let playersList = [];
                      if (Array.isArray(playerKeys)) {
                        if (teamA?.[playerKeys[0]]) playersList.push(teamA[playerKeys[0]].name);
                        if (teamB?.[playerKeys[0]]) playersList.push(teamB[playerKeys[0]].name);
                        if (teamA?.[playerKeys[1]]) playersList.push(teamA[playerKeys[1]].name);
                        if (teamB?.[playerKeys[1]]) playersList.push(teamB[playerKeys[1]].name);
                      } else {
                        playersList = [
                          ...teamA?.[playerKeys]?.map((p) => p.name) || [],
                          ...teamB?.[playerKeys]?.map((p) => p.name) || [],
                        ];
                      }

                      return (
                        <div key={cat} style={{ marginBottom: 12 }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 4, letterSpacing: 0.5 }}>
                            {cat}
                          </div>
                          <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 8, padding: '6px 8px', background: 'var(--input)', borderRadius: 6 }}>
                            {playersList.length > 0 ? playersList.join(' vs ') : 'No players assigned'}
                          </div>

                          {/* Timer + Score */}
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: '80px 1fr',
                            gap: 8,
                          }}>
                            {/* Timer */}
                            <div style={{
                              background: 'var(--input)',
                              padding: 8,
                              borderRadius: 8,
                              textAlign: 'center',
                            }}>
                              <div style={{ fontSize: 20, fontFamily: 'monospace', fontWeight: 900, marginBottom: 4, color: matchData.timers[i].isRunning ? '#10b981' : 'var(--text)' }}>
                                {formatTime(matchData.timers[i].elapsed)}
                              </div>
                              <div style={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                                <Button
                                  size="sm"
                                  onClick={() => toggleTimer(matchId, i)}
                                  variant={matchData.timers[i].isRunning ? 'primary' : 'secondary'}
                                >
                                  {matchData.timers[i].isRunning ? '⏸' : '▶'}
                                </Button>
                                <Button size="sm" variant="ghost" onClick={() => resetTimer(matchId, i)}>
                                  🔄
                                </Button>
                              </div>
                            </div>

                            {/* Score */}
                            <div style={{
                              background: 'var(--input)',
                              padding: 8,
                              borderRadius: 8,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}>
                              <div style={{ textAlign: 'center', flex: 1 }}>
                                <button
                                  onClick={() => updateScore(matchId, i, 'a', -1)}
                                  style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', fontSize: 14, fontWeight: 700, marginBottom: 2 }}
                                >
                                  −
                                </button>
                                <div style={{ fontSize: 20, fontWeight: 900 }}>{matchData.scores[i].a}</div>
                                <button
                                  onClick={() => updateScore(matchId, i, 'a', 1)}
                                  style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', fontSize: 14, fontWeight: 700, marginTop: 2 }}
                                >
                                  +
                                </button>
                              </div>
                              <div style={{ fontWeight: 700, color: 'var(--muted)' }}>—</div>
                              <div style={{ textAlign: 'center', flex: 1 }}>
                                <button
                                  onClick={() => updateScore(matchId, i, 'b', -1)}
                                  style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', fontSize: 14, fontWeight: 700, marginBottom: 2 }}
                                >
                                  −
                                </button>
                                <div style={{ fontSize: 20, fontWeight: 900 }}>{matchData.scores[i].b}</div>
                                <button
                                  onClick={() => updateScore(matchId, i, 'b', 1)}
                                  style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', fontSize: 14, fontWeight: 700, marginTop: 2 }}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                      <Button onClick={() => submitScores(matchId)} size="sm" fullWidth style={{ background: '#10b981' }}>
                        {getAutoQueueButtonText(match.court)}
                      </Button>
                    </div>
                  </div>
                )}

                {/* Collapsed View - Click to Expand */}
                {!isExpanded && (
                  <Button
                    onClick={() => setExpandedMatch(matchId)}
                    variant="outline"
                    fullWidth
                    size="sm"
                  >
                    ⚡ Score This Match
                  </Button>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Edit Team Modal */}
      {editingTeam && (
        <Modal isOpen={true} title={`Edit Team - Round ${div.schedule.find((m) => m.teamAId === editingTeam || m.teamBId === editingTeam)?.round}`} onClose={() => setEditingTeam(null)} size="md">
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 8, color: 'var(--muted)', letterSpacing: 0.5 }}>♂♂ MEN'S DOUBLES (2 players)</div>
            {div.players.filter((p) => p.gender === 'M').map((player) => (
              <div key={player.id} onClick={() => {
                const isSelected = editForm.menPlayers.some((p) => p.id === player.id);
                if (isSelected) {
                  setEditForm((prev) => ({
                    ...prev,
                    menPlayers: prev.menPlayers.filter((p) => p.id !== player.id),
                  }));
                } else if (editForm.menPlayers.length < 2) {
                  setEditForm((prev) => ({
                    ...prev,
                    menPlayers: [...prev.menPlayers, player],
                  }));
                }
              }}
                style={{
                  padding: 10,
                  borderRadius: 8,
                  marginBottom: 6,
                  background: editForm.menPlayers.some((p) => p.id === player.id) ? 'rgba(16, 185, 129, 0.1)' : 'var(--input)',
                  border: editForm.menPlayers.some((p) => p.id === player.id) ? '2px solid #10b981' : '1px solid var(--border)',
                  cursor: 'pointer',
                }}>
                <input type="checkbox" checked={editForm.menPlayers.some((p) => p.id === player.id)} onChange={() => {}} style={{ marginRight: 8 }} />
                {player.name} <span style={{ color: 'var(--muted)', fontSize: 11 }}>{'★'.repeat(player.skill)}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 8, color: 'var(--muted)', letterSpacing: 0.5 }}>♀♀ WOMEN'S DOUBLES (2 players)</div>
            {div.players.filter((p) => p.gender === 'F').map((player) => (
              <div key={player.id} onClick={() => {
                const isSelected = editForm.womenPlayers.some((p) => p.id === player.id);
                if (isSelected) {
                  setEditForm((prev) => ({
                    ...prev,
                    womenPlayers: prev.womenPlayers.filter((p) => p.id !== player.id),
                  }));
                } else if (editForm.womenPlayers.length < 2) {
                  setEditForm((prev) => ({
                    ...prev,
                    womenPlayers: [...prev.womenPlayers, player],
                  }));
                }
              }}
                style={{
                  padding: 10,
                  borderRadius: 8,
                  marginBottom: 6,
                  background: editForm.womenPlayers.some((p) => p.id === player.id) ? 'rgba(16, 185, 129, 0.1)' : 'var(--input)',
                  border: editForm.womenPlayers.some((p) => p.id === player.id) ? '2px solid #10b981' : '1px solid var(--border)',
                  cursor: 'pointer',
                }}>
                <input type="checkbox" checked={editForm.womenPlayers.some((p) => p.id === player.id)} onChange={() => {}} style={{ marginRight: 8 }} />
                {player.name} <span style={{ color: 'var(--muted)', fontSize: 11 }}>{'★'.repeat(player.skill)}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 8, color: 'var(--muted)', letterSpacing: 0.5 }}>🔀 MIXED DOUBLES</div>
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>Male Player</div>
              <select onChange={(e) => {
                const player = div.players.find((p) => p.id === e.target.value);
                setEditForm((prev) => ({ ...prev, mixedMale: player }));
              }} value={editForm.mixedMale?.id || ''} style={{
                width: '100%',
                padding: '8px 12px',
                background: 'var(--input)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text)',
                fontSize: 13,
              }}>
                <option value="">Select male player</option>
                {div.players.filter((p) => p.gender === 'M').map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 4 }}>Female Player</div>
              <select onChange={(e) => {
                const player = div.players.find((p) => p.id === e.target.value);
                setEditForm((prev) => ({ ...prev, mixedFemale: player }));
              }} value={editForm.mixedFemale?.id || ''} style={{
                width: '100%',
                padding: '8px 12px',
                background: 'var(--input)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text)',
                fontSize: 13,
              }}>
                <option value="">Select female player</option>
                {div.players.filter((p) => p.gender === 'F').map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <Button onClick={saveTeamEdit} size="lg" fullWidth>Save Changes</Button>
            <Button onClick={() => setEditingTeam(null)} variant="secondary" size="lg" fullWidth>Cancel</Button>
          </div>
        </Modal>
      )}

      {/* Pending Matches - Available to Open */}
      {pendingMatches.length > 0 && (
        <div>
          <h2 style={{ fontSize: 14, fontWeight: 800, marginBottom: 12 }}>
            📋 Waiting Matches ({pendingMatches.length - Object.keys(activeMatches).length})
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            '@media (min-width: 640px)': { gridTemplateColumns: 'repeat(2, 1fr)' },
            '@media (min-width: 1024px)': { gridTemplateColumns: 'repeat(3, 1fr)' },
            gap: 12,
          }}>
            {pendingMatches
              .filter((m) => !activeMatches[m.id])
              .map((match) => {
                const teamA = div.teams.find((t) => t.id === match.teamAId);
                const teamB = div.teams.find((t) => t.id === match.teamBId);
                return (
                  <Card key={match.id} style={{ opacity: 0.8 }}>
                    <Badge color="#a855f7" style={{ marginBottom: 8 }}>Round {match.round} · Court {match.court}</Badge>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                      <div style={{ fontWeight: 700, fontSize: 12 }}>{teamA?.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)' }}>vs</div>
                      <div style={{ fontWeight: 700, fontSize: 12 }}>{teamB?.name}</div>
                    </div>
                    <Button onClick={() => openMatch(match)} size="sm" fullWidth>
                      ⚡ Start Scoring
                    </Button>
                  </Card>
                );
              })}
          </div>
        </div>
      )}

      {pendingMatches.length === 0 && Object.keys(activeMatches).length === 0 && (
        <Card style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>All matches scored!</h2>
          <p style={{ color: 'var(--muted)' }}>Tournament is complete</p>
        </Card>
      )}
    </div>
  );
}

function StandingsTab({ div, getStandings, config }) {
  const standings = getStandings();

  return (
    <div>
      <h1 style={{ fontSize: 'clamp(20px, 5vw, 24px)', fontWeight: 900, marginBottom: 4 }}>📊 Standings</h1>
      <p style={{ color: 'var(--muted)', fontSize: 'clamp(12px, 2vw, 14px)', marginBottom: 24 }}>Live rankings updated after each match</p>

      {standings.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: 40 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📊</div>
          <p style={{ color: 'var(--muted)' }}>No standings yet. Create teams and schedule matches to see rankings</p>
        </Card>
      ) : (
        <Card>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)' }}>
                  <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: 700, color: 'var(--muted)' }}>Rank</th>
                  <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: 700, color: 'var(--muted)' }}>Team</th>
                  <th style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--muted)' }}>Played</th>
                  <th style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--muted)' }}>Wins</th>
                  <th style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--muted)' }}>Losses</th>
                  <th style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--muted)' }}>GW</th>
                  <th style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--muted)' }}>GL</th>
                  <th style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--muted)' }}>+/-</th>
                  <th style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 700, color: 'var(--muted)' }}>Points</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((team, idx) => (
                  <tr key={team.teamId} style={{
                    borderBottom: '1px solid var(--border)',
                    background: idx === 0 ? 'rgba(16, 185, 129, 0.1)' : 'transparent',
                  }}>
                    <td style={{ padding: '12px 8px', fontWeight: 800, fontSize: 14 }}>
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                    </td>
                    <td style={{ padding: '12px 8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', background: team.teamColor }} />
                        <span style={{ fontWeight: 700 }}>{team.teamName}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'center' }}>{team.played}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#10b981', fontWeight: 700 }}>{team.wins}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', color: '#ef4444', fontWeight: 700 }}>{team.losses}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center' }}>{team.gamesWon}</td>
                    <td style={{ padding: '12px 8px', textAlign: 'center' }}>{team.gamesLost}</td>
                    <td style={{
                      padding: '12px 8px',
                      textAlign: 'center',
                      color: team.pointsFor - team.pointsAgainst >= 0 ? '#10b981' : '#ef4444',
                      fontWeight: 700,
                    }}>
                      {team.pointsFor - team.pointsAgainst > 0 ? '+' : ''}{team.pointsFor - team.pointsAgainst}
                    </td>
                    <td style={{ padding: '12px 8px', textAlign: 'center', fontWeight: 900, color: '#10b981', fontSize: 14 }}>
                      {team.tournamentPoints}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

function SpectatorTab({ div, config, tournament }) {
  const completedMatches = div.schedule.filter((m) => m.scores);
  const pendingMatches = div.schedule.filter((m) => !m.scores);
  const activeMatch = pendingMatches[0];
  const nextMatch = pendingMatches[1];

  const getTeam = (id) => div.teams.find((t) => t.id === id);
  const teamA = activeMatch ? getTeam(activeMatch.teamAId) : null;
  const teamB = activeMatch ? getTeam(activeMatch.teamBId) : null;
  const nextTeamA = nextMatch ? getTeam(nextMatch.teamAId) : null;
  const nextTeamB = nextMatch ? getTeam(nextMatch.teamBId) : null;

  const standings = (() => {
    const s = {};
    div.teams.forEach((team) => {
      s[team.id] = {
        teamId: team.id,
        teamName: team.name,
        teamColor: team.color,
        wins: 0,
        losses: 0,
      };
    });
    completedMatches.forEach((match) => {
      const a = s[match.teamAId];
      const b = s[match.teamBId];
      if (!a || !b) return;
      let aGameWins = 0;
      let bGameWins = 0;
      match.scores.forEach(({ a: scoreA, b: scoreB }) => {
        if (scoreA > scoreB) aGameWins++;
        else if (scoreB > scoreA) bGameWins++;
      });
      if (aGameWins > bGameWins) {
        a.wins++;
        b.losses++;
      } else if (bGameWins > aGameWins) {
        b.wins++;
        a.losses++;
      }
    });
    return Object.values(s).sort((a, b) => b.wins - a.wins);
  })();

  return (
    <div style={{ maxWidth: '100%' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: 2, fontWeight: 700, marginBottom: 4 }}>LIVE BROADCAST</div>
        <div style={{ fontSize: 48, fontWeight: 900, background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: -2 }}>
          🥒 PickleLeague Pro
        </div>
      </div>

      {activeMatch ? (
        <>
          {/* NOW PLAYING */}
          <Card style={{ border: '3px solid #10b981', background: 'rgba(16, 185, 129, 0.05)', marginBottom: 32 }}>
            <Badge color="#10b981" style={{ marginBottom: 12 }}>🎯 NOW PLAYING · ROUND {activeMatch.round} · COURT {activeMatch.court}</Badge>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 32, alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: teamA?.color, margin: '0 auto 16px' }} />
                <h2 style={{ fontSize: 32, fontWeight: 900, margin: 0, marginBottom: 8 }}>{teamA?.name}</h2>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Avg Skill: ★ {teamA?.avgSkill}</div>
              </div>

              <div style={{ textAlign: 'center', fontSize: 24, fontWeight: 900, color: 'var(--muted)' }}>VS</div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: teamB?.color, margin: '0 auto 16px' }} />
                <h2 style={{ fontSize: 32, fontWeight: 900, margin: 0, marginBottom: 8 }}>{teamB?.name}</h2>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>Avg Skill: ★ {teamB?.avgSkill}</div>
              </div>
            </div>

            {/* Match Score display */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 32 }}>
              {['Men\'s Doubles', 'Women\'s Doubles', 'Mixed Doubles'].map((cat, i) => (
                <div key={cat} style={{
                  background: 'var(--input)',
                  borderRadius: 16,
                  padding: 20,
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700, letterSpacing: 0.5, marginBottom: 12 }}>{cat}</div>
                  <div style={{ fontSize: 44, fontWeight: 900, color: '#10b981', letterSpacing: -2, lineHeight: 1 }}>
                    – : –
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {nextMatch && (
            <Card style={{ marginBottom: 32, background: 'var(--input)', padding: 16 }}>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700, letterSpacing: 0.5, marginBottom: 8 }}>⏭️ UP NEXT · ROUND {nextMatch.round} · COURT {nextMatch.court}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>vs</div>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>{nextTeamA?.name}</div>
                </div>
                <div style={{ textAlign: 'center', color: 'var(--muted)' }}>•••</div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>vs</div>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>{nextTeamB?.name}</div>
                </div>
              </div>
            </Card>
          )}
        </>
      ) : (
        <Card style={{ textAlign: 'center', padding: 60, background: 'rgba(16, 185, 129, 0.05)', borderColor: '#10b981' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🏆</div>
          <h2 style={{ fontSize: 32, fontWeight: 900, margin: 0, marginBottom: 8 }}>Tournament Complete!</h2>
          <p style={{ color: 'var(--muted)', fontSize: 16 }}>All matches have been scored</p>
        </Card>
      )}

      {/* LIVE STANDINGS */}
      <Card>
        <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 20 }}>📊 LIVE STANDINGS</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          '@media (min-width: 640px)': { gridTemplateColumns: 'repeat(2, 1fr)' },
          '@media (min-width: 1024px)': { gridTemplateColumns: 'repeat(4, 1fr)' },
          gap: 16,
        }}>
          {standings.slice(0, 8).map((team, idx) => (
            <div key={team.teamId} style={{
              background: idx === 0 ? 'rgba(16, 185, 129, 0.1)' : 'var(--input)',
              borderRadius: 12,
              padding: 16,
              border: idx === 0 ? '2px solid #10b981' : '1px solid var(--border)',
            }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>
                {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4 }}>{team.teamName}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: team.teamColor }} />
                  {team.wins}W – {team.losses}L
                </div>
              </div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#10b981' }}>{team.wins * config.pointsForWin} pts</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function SettingsTab({ config, setConfig }) {
  return (
    <div>
      <h1 style={{ fontSize: 'clamp(20px, 5vw, 24px)', fontWeight: 900, marginBottom: 24 }}>⚙️ Tournament Settings</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        '@media (min-width: 768px)': { gridTemplateColumns: 'repeat(2, 1fr)' },
        '@media (min-width: 1024px)': { gridTemplateColumns: 'repeat(2, 1fr)' },
        gap: 16,
      }}>
        <Card>
          <h2 style={{ fontSize: 15, fontWeight: 800, marginBottom: 16 }}>🎮 Game Format</h2>
          <Input
            label="Points to Win"
            type="select"
            value={config.gameFormat}
            onChange={(v) => setConfig({ ...config, gameFormat: Number(v) })}
            options={GAME_FORMATS}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              type="checkbox"
              id="winByTwo"
              checked={config.winByTwo}
              onChange={(e) => setConfig({ ...config, winByTwo: e.target.checked })}
            />
            <label htmlFor="winByTwo" style={{ cursor: 'pointer', fontSize: 13 }}>Win by 2 required</label>
          </div>
        </Card>

        <Card>
          <h2 style={{ fontSize: 15, fontWeight: 800, marginBottom: 16 }}>🏸 Court Setup</h2>
          <Input
            label="Number of Courts"
            type="select"
            value={config.courtCount}
            onChange={(v) => setConfig({ ...config, courtCount: Number(v) })}
            options={Array.from({ length: 10 }, (_, i) => ({
              value: i + 1,
              label: `${i + 1} Court${i > 0 ? 's' : ''}`,
            }))}
          />
        </Card>

        <Card>
          <h2 style={{ fontSize: 15, fontWeight: 800, marginBottom: 16 }}>🏆 Scoring System</h2>
          <Input
            label="Points for Win"
            type="select"
            value={config.pointsForWin}
            onChange={(v) => setConfig({ ...config, pointsForWin: Number(v) })}
            options={[
              { value: 1, label: '1 point' },
              { value: 2, label: '2 points' },
              { value: 3, label: '3 points' },
            ]}
          />
          <Input
            label="Points for Loss"
            type="select"
            value={config.pointsForLoss}
            onChange={(v) => setConfig({ ...config, pointsForLoss: Number(v) })}
            options={[
              { value: 0, label: '0 points' },
              { value: 1, label: '1 point' },
            ]}
          />
        </Card>

        <Card>
          <h2 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>📋 Tiebreaker Rules</h2>
          <ol style={{ paddingLeft: 20, color: 'var(--muted)', fontSize: 12, lineHeight: 1.8, margin: 0 }}>
            <li>Match Wins</li>
            <li>Game Wins</li>
            <li>Point Differential</li>
            <li>Head-to-Head Record</li>
            <li>Total Points Scored</li>
          </ol>
        </Card>
      </div>
    </div>
  );
}