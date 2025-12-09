import React from "react";
import { View, StyleSheet, Platform, Dimensions } from "react-native";
import { Measurement } from "../types/dust";

// Carga condicional
let Victory: any;
if (Platform.OS === "web") {
  Victory = require("victory");
} else {
  Victory = require("victory-native");
}

const {
  VictoryChart,
  VictoryLine,
  VictoryTheme,
  VictoryAxis
} = Victory;

interface Props {
  data: Measurement[];
}

const TimeSeriesChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) {
    return <View style={styles.container} />;
  }

  const chartData = data.map((m) => ({
    x: new Date(m.timestamp),
    y: m.concentration
  }));

  const windowWidth = Dimensions.get("window").width;
  // Un ancho más grande para web, pero con límite
  const chartWidth = Platform.OS === "web"
    ? Math.min(windowWidth - 80, 900)
    : undefined;

  return (
    <View style={styles.container}>
      <VictoryChart
        theme={VictoryTheme.material}
        scale={{ x: "time" }}
        padding={{ top: 20, left: 60, right: 30, bottom: 50 }}
        height={320}          // más alto que antes
        width={chartWidth}    // en web ocupa más ancho
      >
        <VictoryAxis
          tickFormat={(t: any) => {
            const d = new Date(t);
            return `${d.getHours()}:00`;
          }}
          style={{
            tickLabels: { fontSize: 10, angle: -45, padding: 30 },
            grid: { stroke: "#4b5563", strokeDasharray: "4,4" }
          }}
        />
        <VictoryAxis
          dependentAxis
          label="μg/m³"
          style={{
            tickLabels: { fontSize: 10 },
            axisLabel: { padding: 40, fontSize: 12 },
            grid: { stroke: "#4b5563", strokeDasharray: "4,4" }
          }}
        />
        <VictoryLine
          data={chartData}
          interpolation="monotoneX"
          style={{
            data: { stroke: "#38bdf8", strokeWidth: 2 }
          }}
        />
      </VictoryChart>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 340,     // más alto para que el chart respire
    width: "100%",
    alignItems: "center",
    justifyContent: "center"
  }
});

export default TimeSeriesChart;