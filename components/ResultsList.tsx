import React from 'react';
import { GroundingChunk } from '../types';
import PlaceCard from './PlaceCard';

interface ResultsListProps {
  places: GroundingChunk[];
}

const ResultsList: React.FC<ResultsListProps> = ({ places }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white border-b-2 border-primary/30 pb-2">Nearby Spots</h3>
      {places.map((place, index) => (
        <PlaceCard key={`${place.maps.uri}-${index}`} place={place} />
      ))}
    </div>
  );
};

export default ResultsList;
