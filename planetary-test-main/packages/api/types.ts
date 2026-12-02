export interface PlanetData {
  id: string;
  name: string;
  sign: string;
  degreesInSign: number;
  angle: number;        
  orbitPercent: number; 
  sizePercent: number;  
  color: string;        
  xPercent: number;   
  yPercent: number;     
}

interface Body {
  sign: string;
  degrees_in_sign: number;
  retrograde?: boolean;
}

export interface PlanetaryApiResponse {
  bodies: Record<string, Body>;
}
