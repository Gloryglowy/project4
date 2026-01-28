import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="page">
      <div className="id-card">
       
        <div className="punch-hole"></div>

        <div className="header">
          <h3>KL UNIVERSITY</h3>
          <span className="badge">STUDENT</span>
        </div>

        <div className="photo-section">
          <div className="photo-placeholder">
             
             <span>PHOTO</span>
          </div>
        </div>

        <div className="details">
          <h2 className="name">K.Glory</h2>
          <p className="id-pill">ID: 2500031830</p>
          
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Branch</span>
              <span className="value">CSE</span>
            </div>
            <div className="info-item">
              <span className="label">Year</span>
              <span className="value">2025-2029</span>
            </div>
          </div>
        </div>

        <div className="footer">
          
          <div className="barcode"></div>
        </div>
      </div>
    </div>
  );
}

export default App;