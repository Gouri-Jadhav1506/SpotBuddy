import React from 'react';
import SpotBuddyIcon from './icons/SpotBuddyIcon';

const Header: React.FC = () => {
  return (
    <header className="py-8 text-center">
      <div className="inline-flex items-center gap-4 group">
        <SpotBuddyIcon className="w-16 h-16 text-primary"/>
        <div>
           <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 dark:text-white">
            Spot<span className="text-primary">Buddy</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Your smart companion for nearby places.</p>
        </div>
      </div>
    </header>
  );
};

export default Header;