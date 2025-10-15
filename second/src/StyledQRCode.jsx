import React, { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import './StyledQRCode.css';

const StyledQRCode = ({
    value,
    bgImageSrc,
    size = 300,
    dotScaleFactor = 2,
    downloadFilename = 'qrcode',
    downloadFileExtension = 'png'
}) => {
    const qrRef = useRef(null);
    const bgImageRef = useRef(null);

    useEffect(() => {
        if (qrRef.current) {
            qrRef.current.innerHTML = "";
        }


        const internalSize = size * dotScaleFactor;


        const qrCodeInstance = new QRCodeStyling({
            width: internalSize,
            height: internalSize,
            data: value,
            margin: 0,
            qrOptions: { errorCorrectionLevel: 'H' },
            backgroundOptions: { color: 'transparent' },
            dotsOptions: { color: '#000000', type: 'dots' },
            cornersSquareOptions: { color: '#000000ff', type: 'extra-rounded' },
            cornersDotOptions: { color: '#000000ff', type: 'dot' },
        });


        if (qrRef.current) {
            qrCodeInstance.append(qrRef.current);
        }
    }, [value, bgImageSrc, size, dotScaleFactor]);


    const handleDownload = () => {
    if (!qrRef.current || !bgImageRef.current) return;

    const qrCanvas = qrRef.current.querySelector('canvas');
    const bgImage = bgImageRef.current;

    if (!qrCanvas) return;

    // Create a new temporary canvas to merge the images
    const finalCanvas = document.createElement('canvas');
    const ctx = finalCanvas.getContext('2d');

    const internalSize = size * dotScaleFactor;
    finalCanvas.width = internalSize;
    finalCanvas.height = internalSize;

    // --- The Merging Process ---
    // 1. Draw the background image onto the new canvas
    ctx.drawImage(bgImage, 0, 0, internalSize, internalSize);

    // 2. Draw the transparent QR code canvas on top of the background
    ctx.drawImage(qrCanvas, 0, 0);

    // --- The Download Process ---
    // Convert the merged canvas to an image data URL
    const dataUrl = finalCanvas.toDataURL(`image/${downloadFileExtension}`);

    // Create a temporary link element to trigger the download
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${downloadFilename}.${downloadFileExtension}`;

    // Append to body, click, and then remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

    return (
        <div className="downloadable-qr-container">
      <div className="qr-bg-container" style={{ width: size, height: size }}>
        <img
          ref={bgImageRef}
          src={bgImageSrc}
          alt="QR Code Background"
          className="qr-background-image"
          crossOrigin="anonymous" 
        />
        <div ref={qrRef} className="qr-foreground" />
      </div>

      <button onClick={handleDownload} className="download-button">
        Download as {downloadFileExtension.toUpperCase()}
      </button>
    </div>
  );
};

export default StyledQRCode;