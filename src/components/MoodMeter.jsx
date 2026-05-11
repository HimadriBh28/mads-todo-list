import React from 'react';
import './MoodMeter.css';

// Default images
import defaultMads1 from '../assets/mads1.jpg';
import defaultMads2 from '../assets/mads2.jpg';
import defaultMads3 from '../assets/mads3.jpg';
import defaultMads4 from '../assets/mads4.jpg';
import defaultMads5 from '../assets/mads5.jpg';
import defaultMads6 from '../assets/mads6.jpg';

function MoodMeter({ completionPercentage, totalTasks, completedCount, characterConfig }) {
  let stage = 0;
  let moodText = "";
  let moodDescription = "";

  if (totalTasks === 0) {
    stage = 0;
    moodText = "Awaiting Orders";
    moodDescription = "Waiting for you to begin.";
  } else if (completionPercentage === 0) {
    stage = 0;
    moodText = "Unimpressed";
    moodDescription = "The journey hasn't started yet.";
  } else if (completionPercentage < 25) {
    stage = 1;
    moodText = "Cautiously Observing";
    moodDescription = "A promising start, but consistency is key.";
  } else if (completionPercentage < 50) {
    stage = 2;
    moodText = "Taking Notice";
    moodDescription = "You have their attention now.";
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
    moodDescription = "You've earned their deepest admiration.";
  }

  // Get the appropriate image
  let currentImage;
  const defaultImages = [defaultMads1, defaultMads2, defaultMads3, defaultMads4, defaultMads5, defaultMads6];
  
  if (characterConfig && characterConfig.photos && characterConfig.photos[stage]) {
    // Use custom uploaded photo
    currentImage = characterConfig.photos[stage];
    console.log(`Using custom photo for stage ${stage}`);
  } else if (characterConfig && characterConfig.isDefault) {
    // Use default Mads photos
    currentImage = defaultImages[stage];
    console.log(`Using default Mads photo for stage ${stage}`);
  } else {
    // Fallback to default
    currentImage = defaultImages[stage];
    console.log(`Using fallback photo for stage ${stage}`);
  }

  const fillPercentage = completionPercentage;
  const characterName = characterConfig?.characterName || 'Mads Mikkelsen';

  return (
    <div className="mood-meter">
      <div className="mood-card">
        <div className="photo-frame">
          <img 
            src={currentImage} 
            alt={`${characterName} - ${moodText}`} 
            className="mads-photo"
            onError={(e) => {
              console.error(`Failed to load image for stage ${stage}`);
              e.target.src = defaultImages[stage];
            }}
          />
          <div className="glow-effect"></div>
        </div>
        
        <div className="mood-info">
          <h3 className="mood-title">{moodText}</h3>
          <p className="mood-description">{moodDescription}</p>
        </div>

        <div className="meter-container">
          <div className="meter-label">
            <span>Progress to {characterName}'s Heart</span>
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
