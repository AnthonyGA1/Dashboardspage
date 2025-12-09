import { Measurement, Site } from "../types/dust";

export const mockSites: Site[] = [
  {
    id: "mantoverde",
    name: "Mantoverde",
    location: "Región de Atacama, Chile"
  },
  {
    id: "sitio-2",
    name: "Sitio de prueba",
    location: "Ubicación ficticia"
  }
];

// Genera datos por horas para N días hacia atrás
export function generateMockMeasurements(siteId: string, daysBack: number): Measurement[] {
  const now = new Date();
  const totalHours = daysBack * 24;
  const data: Measurement[] = [];

  for (let i = totalHours; i >= 0; i--) {
    const t = new Date(now.getTime() - i * 60 * 60 * 1000);

    const base = 50;
    const dailyVariation = 20 * Math.sin((2 * Math.PI * (totalHours - i)) / 24);
    const noise = Math.random() * 10 - 5;

    const concentration = Math.max(0, base + dailyVariation + noise);

    data.push({
      id: `${siteId}-${t.toISOString()}`,
      siteId,
      timestamp: t.toISOString(),
      height_m: 50,
      distance_m: 0,
      concentration
    });
  }

  return data;
}