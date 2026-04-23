import React, { useState, useEffect } from 'react';
import './LeaderboardModal.css';

function LeaderboardModal({ onClose }) {
    const [countdown, setCountdown] = useState(604800);
    const [mockLeaderboard] = useState([
        { rank: 1, username: 'Player1', points: 5000, reward: '5🎟️', medal: '🥇' },
        { rank: 2, username: 'Player2', points: 4500, reward: '3🎟️', medal: '🥈' },
        { rank: 3, username: 'Player3', points: 4000, reward: '2🎟️', medal: '🥉' },
        { rank: 4, username: 'Player4', points: 3800, reward: '🎟️', medal: '🏅' },
        { rank: 5, username: 'Player5', points: 3600, reward: '🎟️', medal: '🏅' },
        { rank: 6, username: 'Player6', points: 3400, reward: '🎟️', medal: '🏅' },
        { rank: 7, username: 'Player7', points: 3200, reward: '🎟️', medal: '🏅' },
        { rank: 8, username: 'Player8', points: 3000, reward: '🎟️', medal: '🏅' },
        { rank: 9, username: 'Player9', points: 2800, reward: '🎟️', medal: '🏅' },
        { rank: 10, username: 'Player10', points: 2600, reward: '🎟️', medal: '🏅' },
    ]);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => (prev > 0 ? prev - 1 : 604800));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${days}d ${hours}h ${minutes}m ${secs}s`;
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="leaderboard-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>📋 Leaderboard</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>
                <div className="countdown-display">
                    ⏱️ {formatTime(countdown)}
                </div>
                <div className="leaderboard-list">
                    {mockLeaderboard.map((player) => (
                        <div key={player.rank} className="leaderboard-item">
                            <div className="rank-medal">{player.medal}</div>
                            <div className="player-info">
                                <div className="player-name">{player.username}</div>
                                <div className="player-points">🎖️ {player.points}</div>
                            </div>
                            <div className="player-reward">{player.reward}</div>
                        </div>
                    ))}
                </div>
                <button className="close-modal-btn" onClick={onClose}>Close</button>
            </div>
        </div>
    );
}

export default LeaderboardModal;