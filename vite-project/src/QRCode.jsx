import React, { useEffect, useRef, useMemo } from 'react';
import QRCodeStyling from 'qr-code-styling';

const qrColor = "#002D62";
function RoundTransparentQRCode({ value, size, className }) {
  const qrCodeRef = useRef(null);

  useEffect(() => {
    if (qrCodeRef.current) {
      const qrCode = new QRCodeStyling({
        width: size,
        height: size,
        data: value,
        shape: 'circle',
        margin: 0,
        qrOptions: { errorCorrectionLevel: 'H' },
        backgroundOptions: { color: 'transparent' },
        dotsOptions: { color: qrColor, type: 'rounded' },
        cornersSquareOptions: { color: qrColor, type: 'extra-rounded' },
        cornersDotOptions: { color: qrColor, type: 'dot' },
      });

      qrCodeRef.current.innerHTML = "";
      qrCode.append(qrCodeRef.current);
    }
  }, [value, size]);


  // const splatterDots = useMemo(() => {
  //   const dots = [];
  //   const dotCount = 150;
  //   const center = size / 2;
  //   const innerRadius = size * 0.4;
  //   const outerRadius = size / 2;

  //   for (let i = 0; i < dotCount; i++) {
  //     const angle = Math.random() * 2 * Math.PI;
  //     const radius = innerRadius + Math.random() * (outerRadius - innerRadius);
  //     const x = center + radius * Math.cos(angle);
  //     const y = center + radius * Math.sin(angle);
  //     const dotRadius = Math.random() * 1.5 + 0.5;
  //     const opacity = Math.random() * 0.7 + 0.3;

  //     dots.push(
  //       <circle key={i} cx={x} cy={y} r={dotRadius} fill={qrColor} opacity={opacity} />
  //     );
  //   }
  //   return dots;
  // }, [size]);

  return (
    <div className={className} style={{ width: size, height: size, position: 'relative' }}>

      <div
        ref={qrCodeRef}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      />
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
      >
        {/* {splatterDots} */}
      </svg>
    </div>
  );
}

export default RoundTransparentQRCode;