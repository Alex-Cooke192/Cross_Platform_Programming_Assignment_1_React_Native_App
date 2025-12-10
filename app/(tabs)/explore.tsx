import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreScreen() {
  const [timeText, setTimeText] = useState("--:--:--");
  const [lastRunMs, setLastRunMs] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setTimeText(new Date().toLocaleTimeString());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const runBenchmark = () => {
    const start = performance.now();
    let total = 0;
    for (let i = 0; i < 10_000_000; i++) total += i;
    const end = performance.now();
    setLastRunMs(end - start);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>CPU Benchmark</Text>

      <Text style={styles.label}>Wall Clock Time:</Text>
      <Text style={styles.value}>{timeText}</Text>

      <Button title="Run Benchmark" onPress={runBenchmark} />

      {lastRunMs != null && (
        <Text style={styles.value}>
          Benchmark Time: {lastRunMs.toFixed(2)} ms
        </Text>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  label: { fontSize: 18 },
  value: { fontSize: 20, marginVertical: 8 }
});
