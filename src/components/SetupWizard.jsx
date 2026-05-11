import React, { useState } from 'react';
import './SetupWizard.css';

function SetupWizard({ onComplete }) {
  const [step, setStep] = useState(1);
  const [characterName, setCharacterName] = useState('');
  const [photos, setPhotos] = useState({
    stage0: null,
    stage1: null,
    stage2: null,
    stage3: null,
    stage4: null,
    stage5: null
  });
  const [previewUrls, setPreviewUrls] = useState({
    stage0: null,
    stage1: null,
    stage2: null,
    stage3: null,
    stage4: null,
    stage5: null
  });

  const stages = [
    { key: 'stage0', name: 'Neutral / Waiting', description: 'When no tasks are added yet' },
    { key: 'stage1', name: 'Slightly Interested', description: 'When 1-24% tasks are complete' },
    { key: 'stage2', name: 'Getting Warmer', description: 'When 25-49% tasks are complete' },
    { key: 'stage3', name: 'Impressed', description: 'When 50-74% tasks are complete' },
    { key: 'stage4', name: 'Almost There', description: 'When 75-99% tasks are complete' },
    { key: 'stage5', name: 'In Love / Captivated', description: 'When 100% tasks are complete' }
  ];

  const handlePhotoUpload = (stageKey, file) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos({ ...photos, [stageKey]: file });
        setPreviewUrls({ ...previewUrls, [stageKey]: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (step === 1 && characterName.trim()) {
      setStep(2);
    } else if (step === 2 && Object.values(photos).every(p => p !== null)) {
      // Save to localStorage
      const config = {
        characterName: characterName,
        photos: {
          stage0: previewUrls.stage0,
          stage1: previewUrls.stage1,
          stage2: previewUrls.stage2,
          stage3: previewUrls.stage3,
          stage4: previewUrls.stage4,
          stage5: previewUrls.stage5
        }
      };
      localStorage.setItem('character-config', JSON.stringify(config));
      onComplete(config);
    }
  };

  const handleSkip = () => {
    // Use default Mads Mikkelsen
    const defaultConfig = {
      characterName: 'Mads Mikkelsen',
      isDefault: true
    };
    localStorage.setItem('character-config', JSON.stringify(defaultConfig));
    onComplete(defaultConfig);
  };

  const isStep2Complete = () => {
    return Object.values(photos).every(p => p !== null);
  };

  return (
    <div className="setup-overlay">
      <div className="setup-modal">
        {step === 1 && (
          <div className="setup-step">
            <h2>Customize Your Experience</h2>
            <p className="setup-subtitle">Who would you like to win over?</p>
            
            <div className="input-group">
              <label>Character or Celebrity Name</label>
              <input
                type="text"
                value={characterName}
                onChange={(e) => setCharacterName(e.target.value)}
                placeholder="e.g., Taylor Swift, Brad Pitt, Zendaya..."
                autoFocus
              />
            </div>
            
            <div className="setup-actions">
              <button className="skip-btn" onClick={handleSkip}>
                Use Default (Mads Mikkelsen)
              </button>
              <button 
                className="next-btn" 
                onClick={handleNext}
                disabled={!characterName.trim()}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="setup-step">
            <h2>Upload Photos for {characterName}</h2>
            <p className="setup-subtitle">Add 6 photos showing different expressions</p>
            
            <div className="photos-grid">
              {stages.map((stage, index) => (
                <div key={stage.key} className="photo-upload-card">
                  <div className="photo-stage-label">
                    <span className="stage-number">{index + 1}</span>
                    <div>
                      <div className="stage-name">{stage.name}</div>
                      <div className="stage-description">{stage.description}</div>
                    </div>
                  </div>
                  
                  <div className="photo-preview-area">
                    {previewUrls[stage.key] ? (
                      <div className="photo-preview">
                        <img src={previewUrls[stage.key]} alt={stage.name} />
                        <button 
                          className="reupload-btn"
                          onClick={() => {
                            setPhotos({ ...photos, [stage.key]: null });
                            setPreviewUrls({ ...previewUrls, [stage.key]: null });
                          }}
                        >
                          Change
                        </button>
                      </div>
                    ) : (
                      <label className="upload-label">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handlePhotoUpload(stage.key, e.target.files[0])}
                          style={{ display: 'none' }}
                        />
                        <div className="upload-placeholder">
                          <span>+</span>
                          <span>Upload Photo</span>
                        </div>
                      </label>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="setup-actions">
              <button className="back-btn" onClick={() => setStep(1)}>
                Back
              </button>
              <button 
                className="complete-btn" 
                onClick={handleNext}
                disabled={!isStep2Complete()}
              >
                Complete Setup
              </button>
            </div>
            
            {!isStep2Complete() && (
              <p className="upload-warning">
                Please upload all 6 photos to continue
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SetupWizard;
