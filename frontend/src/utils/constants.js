// Endangered Species List
export const ENDANGERED_SPECIES = [
  'bluefin tuna',
  'atlantic bluefin',
  'vaquita',
  'whale shark',
  'hammerhead shark',
  'great hammerhead',
  'scalloped hammerhead',
  'sawfish',
  'largetooth sawfish',
  'smalltooth sawfish',
  'sturgeon',
  'beluga sturgeon',
  'european eel',
  'goliath grouper',
  'napoleon wrasse',
  'humphead wrasse',
  'red handfish',
  'angel shark',
  'basking shark',
  'porbeagle shark',
  'oceanic whitetip shark',
  'dusky shark',
  'sandbar shark',
  'silky shark'
];

// User Roles
export const USER_ROLES = {
  FISHER: 'fisher',
  BUYER: 'buyer',
  OFFICIAL: 'official'
};

// Listing Status
export const LISTING_STATUS = {
  AVAILABLE: 'available',
  SOLD: 'sold',
  CANCELLED: 'cancelled'
};

// Report Status
export const REPORT_STATUS = {
  PENDING: 'pending',
  CLEANED: 'cleaned'
};

// Severity Levels
export const SEVERITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
};

// Points System
export const POINTS = {
  REPORT_GARBAGE: 50,
  CLEAN_GARBAGE: 100,
  SUSTAINABLE_LISTING: 25,
  PURCHASE: 10
};

// Sustainability Score
export const SUSTAINABILITY_SCORE = {
  REPORT_CLEANED: 5,
  SUSTAINABLE_PRACTICE: 10,
  ENDANGERED_AVOIDED: 15
};

// API Endpoints
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
