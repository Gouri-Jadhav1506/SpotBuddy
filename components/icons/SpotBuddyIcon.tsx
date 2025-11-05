import React from 'react';

const SpotBuddyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    {/* Animated pulsing rings */}
    <circle
      cx="12"
      cy="10.5"
      r="5"
      fill="none"
      className="animate-scan opacity-70"
      style={{ transformOrigin: 'center', animationDelay: '0s' }}
    />
    <circle
      cx="12"
      cy="10.5"
      r="5"
      fill="none"
      className="animate-scan opacity-70"
      style={{ transformOrigin: 'center', animationDelay: '1s' }}
    />
    
    {/* The map pin icon, which bounces on hover */}
    <g className="group-hover:[animation-play-state:running]" style={{ animationName: 'bounce', animationDuration: '1s', animationIterationCount: 'infinite', animationPlayState: 'paused' }}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        fill="currentColor"
        className="text-primary/20 dark:text-primary/10"
      />
       <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    </g>
  </svg>
);

export default SpotBuddyIcon;