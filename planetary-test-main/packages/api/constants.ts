export const ZODIAC_SIGNS = [
  'Aries',      
  'Taurus',     
  'Gemini',     
  'Cancer',      
  'Leo',       
  'Virgo',     
  'Libra',       
  'Scorpio',     
  'Sagittarius',
  'Capricorn',   
  'Aquarius',    
  'Pisces',     
] as const;

export const PLANET_CONFIG: Record<
  string,
  { name: string; orbitPercent: number; sizePercent: number; color: string }
> = {
  mercury: { name: 'Mercury', orbitPercent: 10,   sizePercent: 2.0, color: 'bg-stone-400' },
  venus:   { name: 'Venus',   orbitPercent: 14.5, sizePercent: 2.5, color: 'bg-amber-200' },
  moon:    { name: 'Moon',    orbitPercent: 19,   sizePercent: 2.2, color: 'bg-slate-200' },
  mars:    { name: 'Mars',    orbitPercent: 23.5, sizePercent: 2.4, color: 'bg-red-500' },
  jupiter: { name: 'Jupiter', orbitPercent: 29,   sizePercent: 4.2, color: 'bg-orange-400' },
  saturn:  { name: 'Saturn',  orbitPercent: 34.5, sizePercent: 3.6, color: 'bg-yellow-500' },
  uranus:  { name: 'Uranus',  orbitPercent: 39,   sizePercent: 3.0, color: 'bg-cyan-400' },
  neptune: { name: 'Neptune', orbitPercent: 43,   sizePercent: 3.0, color: 'bg-blue-600' },
  pluto:   { name: 'Pluto',   orbitPercent: 46.5, sizePercent: 1.8, color: 'bg-purple-300' },
};