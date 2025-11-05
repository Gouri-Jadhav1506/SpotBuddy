import React from 'react';

// An interactive binocular icon inspired by the user-provided image.
const BinocularsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none"
    {...props}
  >
    {/* Binocular Bodies */}
    <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {/* Left Barrel */}
      <path d="M7 5.5 C 7 4, 5 4, 5 5.5 L 4 18.5 C 4 20.5, 8 20.5, 8 18.5 Z" />
      {/* Right Barrel */}
      <path d="M19 5.5 C 19 4, 17 4, 17 5.5 L 16 18.5 C 16 20.5, 20 20.5, 20 18.5 Z" />
    </g>
    {/* Connectors */}
    <g stroke="#f97316" strokeWidth="1.75" strokeLinecap="round"> {/* orange-500 */}
      {/* Top connector strap */}
      <path d="M7.5 7 L 16.5 7" />
      {/* Middle connector */}
      <path d="M9 12 L 15 12" />
    </g>
  </svg>
);

export default BinocularsIcon;