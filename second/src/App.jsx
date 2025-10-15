import React from 'react';
import StyledQRCode from './StyledQRCode';
import bgLogo from './assets/logo.png';
import './App.css';

function App() {
  const qrCodeValue = "https://bipard.bihar.gov.in/";

  return (
    <div className="App">
      <header className="App-header">
        <h1>QR Code with Background Image</h1>
        <p>Finely detailed dots for a better look.</p>

        {/* This is your custom QR code component in action */}
        <StyledQRCode
          value={qrCodeValue}
          bgImageSrc={bgLogo}
          size={350}
          dotScaleFactor={4.0}
          downloadFilename="bipard-qr-code"
          downloadFileExtension="png"
        />
      </header>
    </div>
  );
}

export default App;