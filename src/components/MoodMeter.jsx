import React from 'react';
import './MoodMeter.css';

// Import all Mads Mikkelsen images
import mads1 from '../assets/mads1.jpg';
import mads2 from '../assets/mads2.jpg';
import mads3 from '../assets/mads3.jpg';
import mads4 from '../assets/mads4.jpg';
import mads5 from '../assets/mads5.jpg';
import mads6 from '../assets/mads6.jpg';

function MoodMeter({ completionPercentage, totalTasks, completedCount }) {
  let stage = 0;
  let moodText = "";
  let moodEmoji = "";
  let statusMessage = "";

  if (totalTasks === 0) {
    stage = 0;
    moodText = "Waiting for tasks...";
    moodEmoji = "🕒";
    statusMessage = "Give me something to do!";
  } else if (completionPercentage === 0) {
    stage = 0;
    moodText = "Neutral";
    moodEmoji = "😐";
    statusMessage = "No tasks done yet. Get to work!";
  } else if (completionPercentage < 25) {
    stage = 1;
    moodText = "Slightly Interested";
    moodEmoji = "🙂";
    statusMessage = "You've started... not bad.";
  } else if (completionPercentage < 50) {
    stage = 2;
    moodText = "Getting Warmer";
    moodEmoji = "😊";
    statusMessage = "I'm noticing your effort.";
  } else if (completionPercentage < 75) {
    stage = 3;
    moodText = "Impressed";
    moodEmoji = "😌";
    statusMessage = "You're doing great! Keep going.";
  } else if (completionPercentage < 100) {
    stage = 4;
    moodText = "Almost There";
    moodEmoji = "🥰";
    statusMessage = "So close! Just a few more...";
  } else {
    stage = 5;
    moodText = "IN LOVE WITH YOU";
    moodEmoji = "❤️😍❤️";
    statusMessage = "You've won my heart completely! 🥹";
  }

  const stageImages = [mads1, mads2, mads3, mads4, mads5, mads6];
  const currentImage = stageImages[stage];
  const fillPercentage = completionPercentage;

  return (
    <div className="mood-meter">
      <div className="mood-card">
        <div className="photo-frame">
          <img 
            src={currentImage} 
            alt={`Mads Mikkelsen - ${moodText}`} 
            className="mads-photo"
          />
          <div className="glow-effect"></div>
        </div>
        
        <div className="mood-info">
          <div className="mood-header">
            <span className="mood-emoji">{moodEmoji}</span>
            <h3 className="mood-title">{moodText}</h3>
          </div>
          <p className="mood-message">{statusMessage}</p>
        </div>

        <div className="meter-container">
          <div className="meter-label">
            <span>Progress to Mads' Heart ❤️</span>
            <span className="meter-percentage">{Math.floor(completionPercentage)}%</span>
          </div>
          <div className="meter-bar-bg">
            <div 
              className="meter-bar-fill" 
              style={{ width: `${fillPercentage}%` }}
            >
              <div className="meter-glow"></div>
            </div>
          </div>
          <div className="task-stats">
            <span>📋 {completedCount} / {totalTasks} tasks</span>
          </div>
        </div>

        {completionPercentage === 100 && totalTasks > 0 && (
          <div className="love-explosion">
            <span>💖</span>
            <span>✨</span>
            <span>💘</span>
            <span>⭐</span>
            <span>💕</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default MoodMeter;
