import React from 'react';
import { PlaceCategory } from './types';
import RestaurantIcon from './components/icons/RestaurantIcon';
import HotelIcon from './components/icons/HotelIcon';
import FuelIcon from './components/icons/FuelIcon';
import AtmIcon from './components/icons/AtmIcon';
import SchoolIcon from './components/icons/SchoolIcon';
import CollegeIcon from './components/icons/CollegeIcon';
import ParkIcon from './components/icons/ParkIcon';
import TempleIcon from './components/icons/TempleIcon';
import ShopIcon from './components/icons/ShopIcon';

interface CategoryInfo {
  key: PlaceCategory;
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  promptTerm: string;
  color: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    key: PlaceCategory.RESTAURANT,
    label: 'Restaurants',
    icon: RestaurantIcon,
    promptTerm: 'restaurants',
    color: 'red',
  },
  {
    key: PlaceCategory.HOTEL,
    label: 'Hotels',
    icon: HotelIcon,
    promptTerm: 'hotels',
    color: 'indigo',
  },
  {
    key: PlaceCategory.FUEL,
    label: 'Fuel',
    icon: FuelIcon,
    promptTerm: 'fuel stations',
    color: 'orange',
  },
  {
    key: PlaceCategory.ATM,
    label: 'ATMs',
    icon: AtmIcon,
    promptTerm: 'ATMs',
    color: 'teal',
  },
  {
    key: PlaceCategory.SCHOOL,
    label: 'Schools',
    icon: SchoolIcon,
    promptTerm: 'schools',
    color: 'sky',
  },
  {
    key: PlaceCategory.COLLEGE,
    label: 'Colleges',
    icon: CollegeIcon,
    promptTerm: 'colleges',
    color: 'purple',
  },
  {
    key: PlaceCategory.PARK,
    label: 'Parks',
    icon: ParkIcon,
    promptTerm: 'parks',
    color: 'emerald',
  },
  {
    key: PlaceCategory.TEMPLE,
    label: 'Temples',
    icon: TempleIcon,
    promptTerm: 'temples',
    color: 'amber',
  },
  {
    key: PlaceCategory.SHOP,
    label: 'Shops',
    icon: ShopIcon,
    promptTerm: 'shops',
    color: 'pink',
  },
];