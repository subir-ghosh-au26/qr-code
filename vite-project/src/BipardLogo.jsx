import React from 'react';

const BipardLogo = ({ size, className }) => {
  const viewBoxSize = 200;
  const center = viewBoxSize / 2;

  // Radii and stroke widths for the circles
  const outerRadius = 97;
  const innerRadius = 70;
  const textPathRadius = 77
  const textPathRadiusB = 92

  const pathStartX = center - textPathRadius;
  const pathEndX = center + textPathRadius;

  const pathStartXB = center - textPathRadiusB;
  const pathEndXB = center + textPathRadiusB;


  return (
    <div className={className} style={{ width: size, height: size }}>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        fontFamily="sans-serif"
      >
        <defs>
          <filter id="text-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0.5"
              dy="0.5"
              stdDeviation="0.5"
              floodColor="#000033"
              floodOpacity="0.7"
            />
          </filter>
          <path
            id="textCirclePath"
            d={`
              M ${center - textPathRadius}, ${center}
              a ${textPathRadius},${textPathRadius} 0 1,1 ${textPathRadius * 2},0
              a ${textPathRadius},${textPathRadius} 0 1,1 -${textPathRadius * 2},0
            `}
            fill="none"
          />
          <path
            id="bottomTextPath"
            d={`M ${pathStartXB},${center} A ${textPathRadius},${textPathRadius} 0 0 0 ${pathEndXB},${center}`}
            fill="none"
          />
        </defs>

        {/* Outer Red Circle */}
        <circle
          cx={center}
          cy={center}
          r={outerRadius}
          fill="none"
          stroke="#d42128"
          strokeWidth="5"
        />

        {/* Inner Blue Circle */}
        <circle
          cx={center}
          cy={center}
          r={innerRadius}
          fill="white"
          stroke="#002D62"
          strokeWidth="1"
        />

        {/* Top Circular Text */}
        <text
          fill="#000000ff"
          fontSize="14"
          fontWeight="bold"
          filter="url(#text-shadow)"
          letterSpacing='-1'


        >
          <textPath href="#textCirclePath" startOffset="0%" textAnchor="start">
            बिहार लोक प्रशासन एवं ग्रामीण विकास संस्थान
          </textPath>
        </text>

        {/* Bottom Text */}
        <text fill="#000000ff" fontSize="18" fontWeight="bold" filter="url(#text-shadow)">
          <textPath href="#bottomTextPath" startOffset="50%" textAnchor="middle">
            बि पा र्ड
          </textPath>
        </text>

        {/* Blue Stars */}
        <text
          x="22"
          y="150"
          textAnchor="middle"
          fill="#000000ff"
          fontSize="30"
          fontWeight="bold"
          filter="url(#text-shadow)"
        >
          *
        </text>
        <text
          x="177"
          y="150"
          textAnchor="middle"
          fill="#000000ff"
          fontSize="30"
          fontWeight="bold"
          filter="url(#text-shadow)"
        >
          *
        </text>
      </svg>
    </div>
  );
};

export default BipardLogo;