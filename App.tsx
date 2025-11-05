import React, { useState, useEffect, useCallback } from 'react';
import { PlaceCategory, Coordinates, GroundingChunk } from './types';
import { findNearbyPlaces } from './services/geminiService';
import { CATEGORIES } from './constants';
import Header from './components/Header';
import CategorySelector from './components/CategorySelector';
import ResultsList from './components/ResultsList';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategory | null>(null);
  const [places, setPlaces] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setIsLoading(false);
        },
        (err) => {
          setError(`Error getting location: ${err.message}. Please enable location services.`);
          setIsLoading(false);
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
      setIsLoading(false);
    }
  }, []);

  const handleCategorySelect = useCallback(async (category: PlaceCategory) => {
    if (!location) {
      setError('Could not get your location. Please ensure location services are enabled.');
      return;
    }

    setSelectedCategory(category);
    setIsLoading(true);
    setError(null);
    setPlaces([]);

    try {
      const results = await findNearbyPlaces(category, location);
      setPlaces(results);
    } catch (apiError) {
      console.error(apiError);
      setError('Sorry, we could not find places. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, [location]);

  const renderContent = () => {
    if (isLoading && !selectedCategory) {
      return <div className="text-center p-8"><Loader /><p className="mt-4 text-gray-600 dark:text-gray-300">Getting your location...</p></div>;
    }

    if (error) {
      return <div className="text-center p-8 text-red-500 bg-red-50 dark:bg-red-900/20 rounded-lg">{error}</div>;
    }

    if (!location) {
        return <div className="text-center p-8 text-yellow-600 dark:text-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">Please allow location access to use SpotBuddy.</div>;
    }

    return (
      <>
        <CategorySelector categories={CATEGORIES} onSelect={handleCategorySelect} selectedCategory={selectedCategory} />
        {isLoading && <div className="text-center p-8"><Loader /><p className="mt-4 text-gray-600 dark:text-gray-300">Finding spots for you...</p></div>}
        {!isLoading && places.length > 0 && <ResultsList places={places} />}
        {!isLoading && places.length === 0 && selectedCategory && (
          <div className="text-center p-8 mt-6 text-gray-500 dark:text-gray-400">
            <p>No {CATEGORIES.find(c => c.key === selectedCategory)?.label.toLowerCase()} found nearby.</p>
            <p>Try another category or a different location!</p>
          </div>
        )}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-xs text-gray-400 dark:text-gray-500">
        <p>Powered by Gemini & Google Maps</p>
      </footer>
    </div>
  );
};

export default App;
