import React, { useState } from 'react';
import './ThreeFactorAuth.css';

const ThreeFactorAuth = ({ userType, onLogin }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    fingerprintVerified: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleNextStep = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Step 1 & 2: Validate Credentials with Backend
    if (step < 3) {
       // Only validate on step 2 when we have both
       if (step === 2) {
         try {
           const response = await fetch('http://localhost:5000/api/auth/validate-credentials', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify({
               username: formData.username,
               password: formData.password,
               role: userType
             })
           });
           
           const data = await response.json();
           if (data.success) {
             setStep(step + 1);
           } else {
             setError(data.message);
           }
         } catch (err) {
           setError('Cannot connect to server');
         } finally {
            setLoading(false);
         }
       } else {
         // Just move 1 -> 2
         setLoading(false);
         setStep(step + 1);
       }
    }
  };

  const simulateFingerprintScan = async () => {
    setLoading(true);
    // Call backend to log biometric attempt
    try {
        const response = await fetch('http://localhost:5000/api/auth/verify-biometric', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify({ username: formData.username })
        });
        const data = await response.json();
        
        if (data.success) {
           setFormData({ ...formData, fingerprintVerified: true });
           setTimeout(() => {
              onLogin();
           }, 500); // Small delay for UX
        }
    } catch (err) {
        setError('Biometric Verification Failed');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{userType} Login</h2>
        <div className="progress-bar">
            {/* Same progress bar */}
            <div className={`step ${step >= 1 ? 'active' : ''}`}>1</div>
            <div className="line"></div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>2</div>
            <div className="line"></div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>3</div>
        </div>

        {error && <div className="error-message" style={{color:'red', marginBottom:'10px'}}>{error}</div>}

        <form onSubmit={step < 3 ? handleNextStep : (e) => e.preventDefault()}>
          {step === 1 && (
            <div className="form-group fade-in">
              <label>Professional ID</label>
              <input 
                type="text" 
                name="username" 
                value={formData.username} 
                onChange={handleInputChange} 
                placeholder="Enter ID" 
                required 
              />
              <button type="submit" className="btn-primary">Next</button>
            </div>
          )}

          {step === 2 && (
            <div className="form-group fade-in">
              <label>Password</label>
              <input 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleInputChange} 
                placeholder="Enter Password" 
                required 
              />
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Verifying...' : 'Next'}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="form-group fade-in fingerprint-section">
              <label>Biometric Verification</label>
              <div 
                className={`fingerprint-scanner ${loading ? 'scanning' : ''} ${formData.fingerprintVerified ? 'success' : ''}`}
                onClick={!loading && !formData.fingerprintVerified ? simulateFingerprintScan : undefined}
              >
                <div className="fingerprint-icon">
                    <div className="ridge r1"></div>
                    <div className="ridge r2"></div>
                    <div className="ridge r3"></div>
                </div>
                <p>{loading ? 'Scanning...' : formData.fingerprintVerified ? 'Verified!' : 'Click to Scan Fingerprint'}</p>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ThreeFactorAuth;
