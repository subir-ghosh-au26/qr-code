import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import QRCode from './QRCode';
import BipardLogo from './BipardLogo';
import './App.css';

function App() {

  const qrContainerRef = useRef(null);


  const handleDownload = () => {
    const element = qrContainerRef.current;
    if (element) {
      html2canvas(element, {

        useCORS: true,
        backgroundColor: null,
        scale: 3,
      }).then(canvas => {

        const dataUrl = canvas.toDataURL('image/png');


        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'qr-code-with-logo.png';


        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    }
  };

  const containerSize = 250;
  const qrCodeSize = 170;

  return (
    <div className="app-container">
      <h1>My Round QR Code</h1>


      <div className="qr-image-container" ref={qrContainerRef} style={{ width: containerSize, height: containerSize }}>
        <BipardLogo size={containerSize} className="under" />
        <QRCode
          value="https://www.bipard.bihar.gov.in"
          size={qrCodeSize}
          className='over'
        />
      </div>
      <button onClick={handleDownload} className="download-button">
        Download QR Code
      </button>
    </div>
  );
}

export default App;