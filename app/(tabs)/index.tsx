import React, { useEffect, useState } from "react";
import { Button, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [timeText, setTimeText] = useState<string>("--:--:--");
  const [lastRunMs, setLastRunMs] = useState<number | null>(null);

  // Update wall clock time every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeText(now.toLocaleTimeString());
    };

    updateTime(); // set immediately on mount
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  const runBenchmark = () => {
    const start = performance.now();

    // Example CPU-heavy JS work
    let total = 0;
    for (let i = 0; i < 10_000_000; i++) {
      total += i;
    }

    const end = performance.now();
    setLastRunMs(end - start);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>React Native Benchmark</Text>

      <Text style={styles.label}>Wall Clock Time:</Text>
      <Text style={styles.value}>{timeText}</Text>

      <Button title="Run Benchmark" onPress={runBenchmark} />

      {lastRunMs !== null && (
        <Text style={styles.value}>
          Benchmark Time: {lastRunMs.toFixed(2)} ms
        </Text>
      )}

      <Text style={styles.note}>
        User/system CPU usage still needs to be measured with tools like Android
        Studio Profiler while this screen is running.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  label: { fontSize: 18 },
  value: { fontSize: 18, marginVertical: 8 },
  note: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 20,
    paddingHorizontal: 20,
    opacity: 0.7,
  },
});
