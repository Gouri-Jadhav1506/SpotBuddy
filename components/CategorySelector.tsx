import React from 'react';
import { PlaceCategory } from '../types';
import BinocularsIcon from './icons/BinocularsIcon';

interface CategoryInfo {
  key: PlaceCategory;
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  color: string;
}

interface CategorySelectorProps {
  categories: CategoryInfo[];
  selectedCategory: PlaceCategory | null;
  onSelect: (category: PlaceCategory) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ categories, selectedCategory, onSelect }) => {
  return (
    <div className="mb-8">
      <div className="group flex justify-center items-center gap-3 mb-6 cursor-default">
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">What are you looking for?</h2>
        <BinocularsIcon className="w-8 h-8 text-gray-500 dark:text-gray-400 origin-bottom group-hover:animate-look-around" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.key;
          const color = category.color;

          // Base classes
          const baseClasses = `flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-opacity-50`;

          // Dynamic classes for selected vs. unselected states
          const stateClasses = isSelected
            ? `bg-${color}-500 border-${color}-600 text-white shadow-lg shadow-${color}-500/30 dark:shadow-${color}-900/40 focus:ring-${color}-400`
            : `bg-${color}-100 dark:bg-${color}-900/40 border-${color}-200 dark:border-${color}-700/60 text-${color}-600 dark:text-${color}-300 hover:bg-${color}-200/70 hover:dark:bg-${color}-800/50 hover:border-${color}-300 hover:dark:border-${color}-600 focus:ring-${color}-400`;

          return (
            <button
              key={category.key}
              onClick={() => onSelect(category.key)}
              className={`${baseClasses} ${stateClasses}`}
            >
              <Icon className="w-10 h-10 mb-2" />
              <span className="font-semibold text-sm">{category.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySelector;