import React, { useState } from 'react';

function SetupWizard({ onComplete }) {
  const [step, setStep] = useState(1);
  const [characterName, setCharacterName] = useState('');
  const [uploadedCount, setUploadedCount] = useState(0);
  const [photoUrls, setPhotoUrls] = useState({
    0: null, 1: null, 2: null, 3: null, 4: null, 5: null
  });

  const stages = [
    'Neutral / Waiting',
    'Slightly Interested', 
    'Getting Warmer',
    'Impressed',
    'Almost There',
    'In Love'
  ];

  // Compress image before saving
  const compressImage = (file, callback) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Reduce size by 50%
        canvas.width = img.width / 2;
        canvas.height = img.height / 2;
        
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        // Compress as JPEG with 70% quality
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
        callback(compressedDataUrl);
      };
    };
  };

  const handlePhotoUpload = (index, file) => {
    if (!file) return;
    
    console.log(`Compressing photo ${index + 1}...`);
    compressImage(file, (compressedUrl) => {
      const newPhotoUrls = { ...photoUrls, [index]: compressedUrl };
      setPhotoUrls(newPhotoUrls);
      
      const count = Object.values(newPhotoUrls).filter(url => url !== null).length;
      setUploadedCount(count);
      
      console.log(`Uploaded photo ${index + 1}/6. Total: ${count}/6`);
    });
  };

  const handleComplete = () => {
    console.log('Complete button clicked. Step:', step, 'Uploaded:', uploadedCount);
    
    if (step === 1) {
      if (characterName && characterName.trim()) {
        console.log('Moving to step 2');
        setStep(2);
      } else {
        alert('Please enter a name');
      }
    } else if (step === 2) {
      if (uploadedCount === 6) {
        console.log('Saving configuration...');
        
        // Check total size before saving
        const config = {
          characterName: characterName,
          photos: photoUrls
        };
        
        const configString = JSON.stringify(config);
        const sizeInMB = (configString.length * 2) / (1024 * 1024);
        console.log(`Config size: ${sizeInMB.toFixed(2)} MB`);
        
        if (sizeInMB > 4.5) {
          alert('Images are still too large. Please use smaller images or compress them more.');
          return;
        }
        
        try {
          localStorage.setItem('character-config', JSON.stringify(config));
          console.log('Configuration saved successfully!');
          alert('Setup complete! Click OK to continue.');
          onComplete(config);
        } catch (error) {
          console.error('Save error:', error);
          alert('Images are too large for localStorage. Please use smaller images (under 500KB each).');
        }
      } else {
        alert(`Please upload all 6 photos. You have uploaded ${uploadedCount}/6.`);
      }
    }
  };

  const useDefault = () => {
    console.log('Using default Mads Mikkelsen');
    localStorage.setItem('character-config', JSON.stringify({ 
      characterName: 'Mads Mikkelsen', 
      isDefault: true 
    }));
    onComplete({ characterName: 'Mads Mikkelsen' });
  };

  // Step 1: Name input
  if (step === 1) {
    return (
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(135deg, #0a0a0a, #1a1a2e)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}>
        <div style={{
          background: 'rgba(20,20,30,0.95)',
          padding: '40px',
          borderRadius: '20px',
          width: '400px',
          textAlign: 'center'
        }}>
          <h2 style={{ color: 'white', marginBottom: '10px' }}>Welcome!</h2>
          <p style={{ color: '#aaa', marginBottom: '30px' }}>Who do you want to impress?</p>
          
          <input
            type="text"
            value={characterName}
            onChange={(e) => setCharacterName(e.target.value)}
            placeholder="Enter name (e.g., Taylor Swift)"
            style={{
              width: '100%',
              padding: '12px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid #ff6b6b',
              borderRadius: '10px',
              color: 'white',
              fontSize: '16px',
              marginBottom: '20px'
            }}
            autoFocus
          />
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={useDefault} style={{
              flex: 1,
              padding: '12px',
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '10px',
              color: '#aaa',
              cursor: 'pointer'
            }}>
              Use Default
            </button>
            <button onClick={handleComplete} style={{
              flex: 1,
              padding: '12px',
              background: characterName ? '#ff6b6b' : '#555',
              border: 'none',
              borderRadius: '10px',
              color: 'white',
              cursor: characterName ? 'pointer' : 'not-allowed'
            }}>
              Next Step
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Photo upload
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'linear-gradient(135deg, #0a0a0a, #1a1a2e)',
      padding: '20px',
      overflowY: 'auto',
      zIndex: 9999
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ color: 'white', marginBottom: '10px' }}>
            Upload Photos of {characterName}
          </h2>
          <p style={{ 
            color: uploadedCount === 6 ? '#4caf50' : '#ff6b6b',
            fontSize: '18px',
            fontWeight: 'bold'
          }}>
            {uploadedCount}/6 Photos Uploaded
            {uploadedCount === 6 && ' ✓ Complete!'}
          </p>
          <p style={{ color: '#888', fontSize: '12px', marginTop: '5px' }}>
            Images will be compressed automatically. Use photos under 2MB each for best results.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          {stages.map((stage, index) => (
            <div key={index} style={{
              background: 'rgba(20,20,30,0.8)',
              borderRadius: '15px',
              padding: '15px',
              border: photoUrls[index] ? '2px solid #4caf50' : '1px solid rgba(255,255,255,0.2)'
            }}>
              <h3 style={{ 
                color: '#ff6b6b', 
                fontSize: '14px', 
                marginBottom: '10px',
                display: 'flex',
                justifyContent: 'space-between'
              }}>
                {stage}
                {photoUrls[index] && <span style={{ color: '#4caf50' }}>✓</span>}
              </h3>
              
              <div
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = 'image/jpeg,image/png,image/jpg';
                  input.onchange = (e) => {
                    if (e.target.files && e.target.files[0]) {
                      handlePhotoUpload(index, e.target.files[0]);
                    }
                  };
                  input.click();
                }}
                style={{
                  width: '100%',
                  height: '200px',
                  background: 'rgba(0,0,0,0.3)',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  marginBottom: '10px'
                }}
              >
                {photoUrls[index] ? (
                  <img 
                    src={photoUrls[index]} 
                    alt={stage} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div style={{ textAlign: 'center', color: '#888' }}>
                    <div style={{ fontSize: '40px', marginBottom: '5px' }}>📸</div>
                    <div style={{ fontSize: '12px' }}>Click to upload photo</div>
                  </div>
                )}
              </div>
              
              {photoUrls[index] && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const newPhotoUrls = { ...photoUrls, [index]: null };
                    setPhotoUrls(newPhotoUrls);
                    const newCount = Object.values(newPhotoUrls).filter(url => url !== null).length;
                    setUploadedCount(newCount);
                  }}
                  style={{
                    width: '100%',
                    padding: '8px',
                    background: 'rgba(255,107,107,0.2)',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#ff6b6b',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Remove & Re-upload
                </button>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button onClick={() => setStep(1)} style={{
            padding: '12px 30px',
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '10px',
            color: '#aaa',
            cursor: 'pointer'
          }}>
            Go Back
          </button>
          <button 
            onClick={handleComplete}
            style={{
              padding: '12px 30px',
              background: uploadedCount === 6 ? '#ff6b6b' : '#555',
              border: 'none',
              borderRadius: '10px',
              color: 'white',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: uploadedCount === 6 ? 'pointer' : 'not-allowed'
            }}
          >
            Complete Setup {uploadedCount === 6 ? '✓' : `(${uploadedCount}/6)`}
          </button>
        </div>
        
        {uploadedCount !== 6 && (
          <p style={{ textAlign: 'center', color: '#ff6b6b', marginTop: '20px' }}>
            ⚠️ You need to upload all 6 photos to complete setup
          </p>
        )}
      </div>
    </div>
  );
}

export default SetupWizard;
