import React from 'react';
import { GroundingChunk } from '../types';

interface PlaceCardProps {
  place: GroundingChunk;
}

const ExternalLinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
  </svg>
);


const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  return (
    <a
      href={place.maps.uri}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-xl dark:hover:shadow-primary/20 transition-all duration-300 border border-transparent hover:border-primary/50 group"
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-bold text-lg text-primary dark:text-primary-300 group-hover:underline">{place.maps.title}</h4>
        </div>
        <ExternalLinkIcon className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-primary transition-colors mt-1 flex-shrink-0" />
      </div>
      {place.maps.placeAnswerSources?.[0]?.reviewSnippets?.length > 0 && (
         <div className="mt-3 border-t border-gray-200 dark:border-gray-700 pt-3">
            <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-2">Review Snippets:</p>
            <ul className="space-y-2">
                {place.maps.placeAnswerSources[0].reviewSnippets.slice(0, 2).map((snippet, index) => (
                    <li key={index} className="text-sm text-gray-500 dark:text-gray-400 italic bg-slate-100 dark:bg-gray-700/50 p-2 rounded">
                        "{snippet.text}"
                    </li>
                ))}
            </ul>
         </div>
      )}
    </a>
  );
};

export default PlaceCard;
