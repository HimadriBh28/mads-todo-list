import React from 'react';
import './MoodMeter.css';

import mads1 from '../assets/mads1.jpg';
import mads2 from '../assets/mads2.jpg';
import mads3 from '../assets/mads3.jpg';
import mads4 from '../assets/mads4.jpg';
import mads5 from '../assets/mads5.jpg';
import mads6 from '../assets/mads6.jpg';

function MoodMeter({ completionPercentage, totalTasks, completedCount }) {
  let stage = 0;
  let moodText = "";
  let moodDescription = "";

  if (totalTasks === 0) {
    stage = 0;
    moodText = "Awaiting Orders";
    moodDescription = "Your director is waiting for cues.";
  } else if (completionPercentage === 0) {
    stage = 0;
    moodText = "Unimpressed";
    moodDescription = "The performance has yet to begin.";
  } else if (completionPercentage < 25) {
    stage = 1;
    moodText = "Cautiously Observing";
    moodDescription = "A promising start, but consistency is key.";
  } else if (completionPercentage < 50) {
    stage = 2;
    moodText: "Taking Notice",
    moodDescription = "You have his attention now.";
  } else if (completionPercentage < 75) {
    stage = 3;
    moodText = "Genuinely Impressed";
    moodDescription = "Your dedication is admirable.";
  } else if (completionPercentage < 100) {
    stage = 4;
    moodText = "Deeply Moved";
    moodDescription = "You're exceeding all expectations.";
  } else {
    stage = 5;
    moodText = "Utterly Captivated";
    moodDescription = "You've earned his deepest admiration.";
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
          <h3 className="mood-title">{moodText}</h3>
          <p className="mood-description">{moodDescription}</p>
        </div>

        <div className="meter-container">
          <div className="meter-label">
            <span>Progress</span>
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
            <span>{completedCount} of {totalTasks} tasks completed</span>
          </div>
        </div>

        {completionPercentage === 100 && totalTasks > 0 && (
          <div className="celebration">
            <div className="celebration-text">Masterpiece Complete</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MoodMeter;
