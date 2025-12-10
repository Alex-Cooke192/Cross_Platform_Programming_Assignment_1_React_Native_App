import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function RootLayout() {
  // elapsed "wall clock" time for the benchmark (ms)
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);

  const runBenchmark = () => {
    const start = performance.now(); // real time at start

    // ---- CPU-heavy work you are timing ----
    let total = 0;
    for (let i = 0; i < 10_000_000; i++) {
      total += i;
    }
    // ---------------------------------------

    const end = performance.now();   // real time at end
    setElapsedMs(end - start);       // wall-clock elapsed time
  };

  // Run once when the screen first appears
  useEffect(() => {
    runBenchmark();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>React Native Benchmark</Text>

      <Text style={styles.label}>Wall-clock elapsed time (benchmark):</Text>
      <Text style={styles.value}>
        {elapsedMs === null ? "Running..." : `${elapsedMs.toFixed(2)} ms`}
      </Text>

      <Button title="Run benchmark again" onPress={runBenchmark} />

      <Text style={styles.note}>
        User/system CPU time still has to be read from Android Studio Profiler
        or adb while this benchmark runs.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  label: { fontSize: 18, marginTop: 12, textAlign: "center" },
  value: { fontSize: 18, marginVertical: 8 },
  note: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 20,
    paddingHorizontal: 20,
    opacity: 0.7,
  },
});
