import React, { useMemo, useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import TimeSeriesChart from "../components/TimeSeriesChart";
import { mockSites, generateMockMeasurements } from "../api/dustMock";

function formatDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`; // YYYY-MM-DD
}

// Campo de fecha solo para WEB (input type="date")
interface WebDateFieldProps {
  label: string;
  value: string;
  onChange: (newValue: string) => void;
}

const WebDateField: React.FC<WebDateFieldProps> = ({
  label,
  value,
  onChange
}) => {
  return (
    <View style={styles.filterField}>
      <Text style={styles.filterLabel}>{label}</Text>
      {
        // @ts-ignore: usamos directamente un input HTML
        <input
          type="date"
          value={value}
          onChange={(e: any) => onChange(e.target.value)}
          style={{
            backgroundColor: "#020617",
            borderWidth: 1,
            borderStyle: "solid",
            borderColor: "#334155",
            borderRadius: 8,
            padding: 10,
            color: "#e5e7eb",
            fontSize: 14,
            width: "100%"
          }}
        />
      }
    </View>
  );
};

export default function DashboardScreen() {
  const site = mockSites[0];

  const allMeasurements = useMemo(
    () => generateMockMeasurements(site.id, 7),
    [site.id]
  );

  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  useEffect(() => {
    const today = new Date();
    const twoDaysAgo = new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000);
    setStartDate(formatDate(twoDaysAgo));
    setEndDate(formatDate(today));
  }, []);

  const filteredMeasurements = useMemo(() => {
    if (!startDate && !endDate) return allMeasurements;

    let result = allMeasurements;

    if (startDate) {
      const start = new Date(startDate + "T00:00:00");
      result = result.filter((m) => new Date(m.timestamp) >= start);
    }

    if (endDate) {
      const end = new Date(endDate + "T23:59:59");
      result = result.filter((m) => new Date(m.timestamp) <= end);
    }

    return result;
  }, [allMeasurements, startDate, endDate]);

  const values = filteredMeasurements.map((m) => m.concentration);
  const avg =
    values.reduce((sum, v) => sum + v, 0) / (values.length || 1);
  const max = values.length ? Math.max(...values) : 0;
  const threshold = 70;
  const overPct =
    (values.filter((v) => v > threshold).length / (values.length || 1)) * 100;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>DustMapping Dashboard</Text>
      <Text style={styles.subtitle}>
        {site.name} · {site.location}
      </Text>

      {/* Filtros de fecha */}
      <View style={styles.filterCard}>
        <Text style={styles.filterTitle}>Rango de fechas</Text>
        <View style={styles.filterRow}>
          <WebDateField
            label="Desde"
            value={startDate}
            onChange={setStartDate}
          />
          <WebDateField
            label="Hasta"
            value={endDate}
            onChange={setEndDate}
          />
        </View>
        <Text style={styles.filterHelp}>
          Selecciona un rango de fechas para filtrar la serie y los KPIs.
        </Text>
      </View>

      {/* KPIs */}
      <View style={styles.kpiRow}>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Conc. media</Text>
          <Text style={styles.kpiValue}>
            {values.length ? `${avg.toFixed(1)} μg/m³` : "--"}
          </Text>
        </View>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Máximo</Text>
          <Text style={styles.kpiValue}>
            {values.length ? `${max.toFixed(1)} μg/m³` : "--"}
          </Text>
        </View>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiLabel}>Sobre {threshold} μg/m³</Text>
          <Text style={styles.kpiValue}>
            {values.length ? `${overPct.toFixed(0)} %` : "--"}
          </Text>
        </View>
      </View>

      {/* Gráfico */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Serie de tiempo (concentración)</Text>
        <TimeSeriesChart data={filteredMeasurements} />
      </View>

      {/* Placeholder mapa / corte */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Mapa / Corte vertical</Text>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapText}>
            Aquí después vamos a mostrar el mapa/corte vertical generado
            desde tus matrices DustMapping (mpl).
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#020617"
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 24
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#e5e7eb"
  },
  subtitle: {
    fontSize: 14,
    color: "#9ca3af",
    marginBottom: 16
  },
  filterCard: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1f2937"
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#e5e7eb",
    marginBottom: 8
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  filterField: {
    flex: 1,
    marginRight: 8
  },
  filterLabel: {
    fontSize: 12,
    color: "#9ca3af",
    marginBottom: 4
  },
  filterHelp: {
    marginTop: 8,
    fontSize: 11,
    color: "#6b7280"
  },
  kpiRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16
  },
  kpiCard: {
    backgroundColor: "#020617",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexBasis: "32%",
    borderWidth: 1,
    borderColor: "#1f2937"
  },
  kpiLabel: {
    fontSize: 12,
    color: "#9ca3af"
  },
  kpiValue: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: "700",
    color: "#e5e7eb"
  },
  card: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1f2937"
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#e5e7eb",
    marginBottom: 8
  },
  mapPlaceholder: {
    height: 200,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#334155",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16
  },
  mapText: {
    fontSize: 14,
    color: "#9ca3af",
    textAlign: "center"
  }
});