export interface Site {
  id: string;
  name: string;
  location: string;
}

// Medición puntual
export interface Measurement {
  id: string;
  siteId: string;
  timestamp: string;     // ISO
  height_m: number;
  distance_m: number;
  concentration: number; // μg/m³
}